const fs = require('fs');
const path = require('path');
const { exec, execFile } = require('child_process');
const { readJsonBody, sendJson } = require('../lib/http-utils');

const ALLOWED_EDIT_DIRS = ['kinh-nghiem', 'sua-loi', 'hoc-hoi', 'ca-nhan'];
const ALLOWED_CATEGORY_MAP = {
  'kinh-nghiem': { prefix: 'KN', dir: 'kinh-nghiem' },
  'sua-loi': { prefix: 'SL', dir: 'sua-loi' },
  'hoc-hoi': { prefix: 'HH', dir: 'hoc-hoi' }
};

function sanitizeRelPath(relPath) {
  return path.normalize(relPath).replace(/^(\.\.[\/\\])+/, '');
}

async function handleUpdateArticle(req, res, { rootDir }) {
  try {
    const payload = await readJsonBody(req);
    const { relPath, content } = payload;
    if (!relPath || typeof content !== 'string') {
      return sendJson(res, 400, { error: 'Thiếu đường dẫn bài viết hoặc nội dung.' });
    }

    const safeRel = sanitizeRelPath(relPath);
    const targetPath = path.join(rootDir, safeRel);
    const isAllowed = ALLOWED_EDIT_DIRS.some(dir => targetPath.startsWith(path.join(rootDir, dir)));
    if (!isAllowed) {
      return sendJson(res, 403, { error: 'Không có quyền chỉnh sửa đường dẫn này.' });
    }

    fs.writeFileSync(targetPath, content, 'utf8');

    exec('node app/build-data.js', { cwd: rootDir }, (buildErr) => {
      if (buildErr) console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
      sendJson(res, 200, {
        success: true,
        message: 'Đã lưu và đồng bộ thành công!'
      });
    });
  } catch (err) {
    sendJson(res, 500, { error: 'Lỗi cập nhật bài viết: ' + err.message });
  }
}

async function handleCreateArticle(req, res, { rootDir }) {
  try {
    const payload = await readJsonBody(req);
    const { category, title } = payload;
    if (!category || !title) {
      return sendJson(res, 400, { error: 'Vui lòng cung cấp danh mục và tiêu đề bài viết.' });
    }

    const catInfo = ALLOWED_CATEGORY_MAP[category];
    if (!catInfo) {
      return sendJson(res, 400, { error: 'Danh mục không hợp lệ.' });
    }

    const catDirPath = path.join(rootDir, catInfo.dir);
    if (!fs.existsSync(catDirPath)) fs.mkdirSync(catDirPath, { recursive: true });

    const files = fs.readdirSync(catDirPath);
    let maxNum = 0;
    const numRegex = new RegExp(`^(?:${catInfo.prefix.toLowerCase()}|cd)-(\\d+)`, 'i');
    files.forEach(f => {
      const m = f.match(numRegex);
      if (m) {
        const val = parseInt(m[1], 10);
        if (val > maxNum) maxNum = val;
      }
    });
    const nextNum = String(maxNum + 1).padStart(3, '0');
    const nextId = `${catInfo.prefix}-${nextNum}`;

    const slug = title.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50);

    const filename = `${catInfo.prefix.toLowerCase()}-${nextNum}-${slug || 'bai-moi'}.md`;
    const filePath = path.join(catDirPath, filename);

    const templatePath = path.join(catDirPath, 'TEMPLATE.md');
    let initialContent = '';
    if (fs.existsSync(templatePath)) {
      initialContent = fs.readFileSync(templatePath, 'utf8');
      const today = new Date().toISOString().slice(0, 10);
      initialContent = initialContent
        .replace(/\[MÃ_BÀI\]|\[MÃ_CHỦ_ĐỀ\]|\[MÃ_LỖI\]/g, nextId)
        .replace(/\[TIÊU ĐỀ.*?\]|\[TÊN CÔNG NGHỆ.*?\]|\[TÊN LỖI.*?\]/g, title)
        .replace(/YYYY-MM-DD/g, today);
    } else {
      initialContent = `# ${title}\n\n> **Mã:** \`${nextId}\`  \n\n---\n\n## 1. Nội dung\n- Ghi chép tại đây...`;
    }

    fs.writeFileSync(filePath, initialContent, 'utf8');

    exec('node app/build-data.js', { cwd: rootDir }, (buildErr) => {
      if (buildErr) console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
      sendJson(res, 200, {
        success: true,
        id: nextId,
        path: path.relative(rootDir, filePath).replace(/\\/g, '/'),
        content: initialContent
      });
    });
  } catch (err) {
    sendJson(res, 500, { error: 'Lỗi tạo bài viết: ' + err.message });
  }
}

async function handleDeleteArticle(req, res, { rootDir }) {
  try {
    const payload = await readJsonBody(req);
    const { relPath } = payload;
    if (!relPath) {
      return sendJson(res, 400, { error: 'Thiếu đường dẫn file cần xóa.' });
    }

    const safeRel = sanitizeRelPath(relPath);
    const targetPath = path.join(rootDir, safeRel);
    const allowedDirs = ['kinh-nghiem', 'sua-loi', 'hoc-hoi'];
    const matchedDir = allowedDirs.find(dir => targetPath.startsWith(path.join(rootDir, dir)));
    if (!matchedDir) {
      return sendJson(res, 403, { error: 'Không được phép xóa file ngoài các thư mục chuyên đề.' });
    }

    if (!fs.existsSync(targetPath)) {
      return sendJson(res, 404, { error: 'File bài viết không tồn tại.' });
    }

    fs.unlinkSync(targetPath);
    console.log(`[DELETE] Đã xóa bài viết: ${safeRel}`);

    const dirFullPath = path.join(rootDir, matchedDir);
    const prefixMap = { 'kinh-nghiem': 'kn', 'sua-loi': 'sl', 'hoc-hoi': 'hh' };
    const prefix = prefixMap[matchedDir] || 'kn';
    const prefixUpper = prefix.toUpperCase();

    const allFiles = fs.readdirSync(dirFullPath).filter(f => f.endsWith('.md') && f.toLowerCase() !== 'template.md');
    const fileList = [];
    const fileRegex = new RegExp(`^${prefix}-(\\d+)-(.*)\\.md$`, 'i');

    allFiles.forEach(f => {
      const m = f.match(fileRegex);
      if (m) {
        fileList.push({ oldFileName: f, num: parseInt(m[1], 10), slug: m[2] });
      }
    });

    fileList.sort((a, b) => a.num - b.num);

    fileList.forEach((item, index) => {
      const newNumStr = String(index + 1).padStart(3, '0');
      const newId = `${prefixUpper}-${newNumStr}`;
      const newFileName = `${prefix}-${newNumStr}-${item.slug}.md`;

      const oldFilePath = path.join(dirFullPath, item.oldFileName);
      const newFilePath = path.join(dirFullPath, newFileName);

      if (fs.existsSync(oldFilePath)) {
        let content = fs.readFileSync(oldFilePath, 'utf8');
        content = content.replace(new RegExp(`\\[${prefixUpper}-\\d+\\]`, 'gi'), `[${newId}]`);
        content = content.replace(new RegExp(`>\\s*\\*\\*Mã:\\*\\*\\s*\`?${prefixUpper}-\\d+\`?`, 'gi'), `> **Mã:** \`${newId}\``);
        fs.writeFileSync(oldFilePath, content, 'utf8');

        if (item.oldFileName !== newFileName) {
          fs.renameSync(oldFilePath, newFilePath);
          console.log(`[RENUMBER] ${item.oldFileName} -> ${newFileName} (ID: ${newId})`);
        }
      }
    });

    try {
      const readmePath = path.join(rootDir, 'README.md');
      if (fs.existsSync(readmePath)) {
        let readme = fs.readFileSync(readmePath, 'utf8');
        const deletedBase = path.basename(safeRel);
        readme = readme.split('\n').filter(line => !line.includes(deletedBase)).join('\n');
        fs.writeFileSync(readmePath, readme, 'utf8');
      }
    } catch (e) {
      console.warn('[WARN] Lỗi cập nhật README.md sau khi xóa:', e);
    }

    exec('node app/build-data.js', { cwd: rootDir }, (buildErr) => {
      if (buildErr) console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
      sendJson(res, 200, {
        success: true,
        message: 'Đã xóa bài viết và tự động tịnh tiến lại số thứ tự thành công!'
      });
    });
  } catch (err) {
    sendJson(res, 500, { error: 'Lỗi xóa bài viết: ' + err.message });
  }
}

function handleArticleHistory(req, res, { rootDir, port }) {
  const urlObj = new URL(req.url, `http://localhost:${port}`);
  const relPath = urlObj.searchParams.get('path');
  if (!relPath) {
    return sendJson(res, 400, { error: 'Thiếu tham số path.' });
  }

  const safeRel = sanitizeRelPath(relPath);
  const targetPath = path.join(rootDir, safeRel);

  let stats = null;
  try {
    if (fs.existsSync(targetPath)) stats = fs.statSync(targetPath);
  } catch {}

  const gitArgs = ['log', '--follow', '--format=%H|%ad|%an|%s', '--date=iso', '--', safeRel.replace(/\\/g, '/')];
  execFile('git', gitArgs, { cwd: rootDir }, (err, stdout) => {
    const history = [];
    if (!err && stdout && stdout.trim()) {
      stdout.trim().split('\n').forEach(line => {
        const parts = line.split('|');
        if (parts.length >= 4) {
          history.push({
            commit: parts[0].slice(0, 7),
            date: parts[1],
            author: parts[2],
            message: parts.slice(3).join('|')
          });
        }
      });
    }

    if (history.length === 0 && stats) {
      history.push({
        commit: 'local',
        date: stats.mtime.toISOString(),
        author: 'DevSpace User',
        message: 'Tạo / Cập nhật gần nhất trên máy cục bộ'
      });
    }

    sendJson(res, 200, {
      success: true,
      path: safeRel,
      history,
      fileStats: stats ? { created: stats.birthtime, modified: stats.mtime } : null
    });
  });
}

module.exports = {
  handleUpdateArticle,
  handleCreateArticle,
  handleDeleteArticle,
  handleArticleHistory
};
