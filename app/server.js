/**
 * LOCAL SERVER & YOUTUBE LEARNING HUB API
 * Tự động chạy live server ở cổng 3000 và phục vụ API bóc tách video
 * Chạy: node server.js
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { YoutubeTranscript } = require('youtube-transcript');
const { getEnvApiKey: readEnvApiKey } = require('./lib/env');
const { extractVideoId, fetchVideoMeta } = require('./lib/youtube');

const PORT = 3000;
const APP_DIR = __dirname;
const ROOT = path.resolve(__dirname, '..');

let sseClients = [];
function notifyClients(event, data) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  sseClients.forEach(client => {
    try {
      client.write(payload);
    } catch (err) {
      console.warn(`[SSE] Không thể gửi sự kiện tới client: ${err.message}`);
    }
  });
}

// Watcher tự động chạy build-data.js khi các thư mục markdown thay đổi
let buildDebounceTimer = null;
const watchDirs = ['kinh-nghiem', 'sua-loi', 'hoc-hoi', 'ca-nhan'];
watchDirs.forEach(dirName => {
  const targetDir = path.join(ROOT, dirName);
  if (fs.existsSync(targetDir)) {
    fs.watch(targetDir, { recursive: true }, (eventType, filename) => {
      if (!filename || !filename.endsWith('.md')) return;
      clearTimeout(buildDebounceTimer);
      buildDebounceTimer = setTimeout(() => {
        console.log(`[WATCHER] Phát hiện thay đổi trong ${filename}, đang đồng bộ data.js...`);
        exec('node app/build-data.js', { cwd: ROOT }, (err, stdout, stderr) => {
          if (err) {
            console.error(`[WATCHER] Lỗi đồng bộ data.js: ${err.message}`);
            if (stderr) console.error(stderr.trim());
            return;
          }
          console.log('[WATCHER] Đồng bộ thành công, gửi tín hiệu reload tới client.');
          notifyClients('reload', { file: filename });
        });
      }, 300);
    });
  }
});

const getEnvApiKey = () => readEnvApiKey(ROOT);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer(async (req, res) => {
  // Bật CORS để cho phép gọi API ngay cả khi mở file:// trực tiếp
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const reqPath = decodeURI(parsedUrl.pathname);

  // API 0: Backend Proxy gọi Gemini AI (Bảo mật: Không để lộ API Key ra Client/LocalStorage)
  if (reqPath === '/api/ai/chat' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const key = getEnvApiKey();
        if (!key) {
          res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Chưa cấu hình GEMINI_API_KEY trong file .env của dự án.' }));
        }

        const payload = JSON.parse(body || '{}');
        const contents = payload.contents;
        if (!contents) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Thiếu trường contents trong payload.' }));
        }

        // Candidate models theo thứ tự ổn định: gemini-3.5-flash-lite -> gemini-3.8-flash
        const candidateModels = [payload.model, 'gemini-3.5-flash-lite', 'gemini-3.8-flash'].filter(Boolean);
        
        async function trySend(models) {
          if (models.length === 0) {
            res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
            return res.end(JSON.stringify({ error: 'Các mô hình AI hiện đang quá tải, vui lòng thử lại sau giây lát.' }));
          }
          const curModel = models[0];
          const postData = JSON.stringify({
            contents,
            generationConfig: payload.generationConfig || { temperature: 0.2, maxOutputTokens: 3000 }
          });

          const geminiReq = https.request({
            hostname: 'generativelanguage.googleapis.com',
            path: `/v1beta/models/${curModel}:generateContent?key=${encodeURIComponent(key)}`,
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(postData)
            }
          }, (geminiRes) => {
            let resData = '';
            geminiRes.on('data', chunk => resData += chunk);
            geminiRes.on('end', () => {
              if (geminiRes.statusCode === 503 || geminiRes.statusCode === 429) {
                console.warn(`[GEMINI WARN] Model ${curModel} trả về ${geminiRes.statusCode}, thử model tiếp theo...`);
                return trySend(models.slice(1));
              }
              res.writeHead(geminiRes.statusCode || 200, { 'Content-Type': 'application/json; charset=utf-8' });
              res.end(resData);
            });
          });

          geminiReq.on('error', () => {
            trySend(models.slice(1));
          });

          geminiReq.write(postData);
          geminiReq.end();
        }

        trySend(candidateModels);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Lỗi máy chủ: ' + err.message }));
      }
    });
    return;
  }

  // API 1: Bóc tách transcript và metadata từ link YouTube
  if (reqPath === '/api/youtube/transcript' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}');
        const videoId = extractVideoId(payload.url || payload.videoId);
        if (!videoId) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Đường link YouTube không hợp lệ.' }));
        }

        const os = require('os');
        const ytdlpExe = fs.existsSync(path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Packages', 'yt-dlp.yt-dlp_Microsoft.Winget.Source_8wekyb3d8bbwe', 'yt-dlp.exe'))
          ? path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Packages', 'yt-dlp.yt-dlp_Microsoft.Winget.Source_8wekyb3d8bbwe', 'yt-dlp.exe')
          : 'yt-dlp';

        const fetchViaYtDlp = (vid) => new Promise((resolve) => {
          const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'yt-sub-'));
          const outTpl = path.join(tmpDir, `${vid}.%(ext)s`);
          const cmd = `"${ytdlpExe}" --js-runtimes node --skip-download --write-subs --write-auto-subs --sub-langs "vi,en,en-US" --sub-format json3 -o "${outTpl}" "https://www.youtube.com/watch?v=${vid}"`;
          exec(cmd, { timeout: 20000 }, () => {
            try {
              const files = fs.readdirSync(tmpDir).filter(f => f.endsWith('.json3'));
              const preferred = files.find(f => f.includes('.vi.')) || files.find(f => f.includes('.en')) || files[0];
              if (!preferred) return resolve([]);
              const raw = JSON.parse(fs.readFileSync(path.join(tmpDir, preferred), 'utf8'));
              const items = (raw.events || [])
                .filter(e => Array.isArray(e.segs) && e.tStartMs != null)
                .map(e => ({
                  text: e.segs.map(s => s.utf8 || '').join('').replace(/\n/g, ' ').trim(),
                  offset: e.tStartMs,
                  duration: e.dDurationMs || 0
                }))
                .filter(e => e.text.length > 0);
              resolve(items);
            } catch {
              resolve([]);
            } finally {
              try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
            }
          });
        });

        const fetchPreferredTranscript = async (vid) => {
          const ytdlpItems = await fetchViaYtDlp(vid);
          if (ytdlpItems.length > 0) return ytdlpItems;

          for (const lang of ['vi', 'en', undefined]) {
            try {
              const res = await (lang
                ? YoutubeTranscript.fetchTranscript(vid, { lang })
                : YoutubeTranscript.fetchTranscript(vid));
              if (res && res.length > 0) return res;
            } catch {
              // thử ngôn ngữ tiếp theo
            }
          }
          return [];
        };

        const [meta, transcripts] = await Promise.all([
          fetchVideoMeta(videoId),
          fetchPreferredTranscript(videoId)
        ]);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
          videoId,
          title: meta.title,
          author: meta.author,
          thumbnail: meta.thumbnail,
          items: transcripts.map(t => ({
            text: t.text,
            offset: Math.round(t.offset / 1000), // chuyển sang giây
            duration: Math.round(t.duration / 1000)
          }))
        }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Lỗi máy chủ: ' + err.message }));
      }
    });
    return;
  }

  // API 2: Lưu bài học đúc kết trực tiếp vào hoc-hoi/ và chạy build-data.js
  if (reqPath === '/api/save-lesson' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const { filename, content, targetDir } = payload;
        if (!filename || !content) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Thiếu tên file hoặc nội dung bài học.' }));
        }

        const allowedSaveDirs = ['hoc-hoi', 'kinh-nghiem', 'sua-loi', 'ca-nhan'];
        const safeDir = allowedSaveDirs.includes(targetDir) ? targetDir : 'hoc-hoi';
        const targetFolder = path.join(ROOT, safeDir);
        if (!fs.existsSync(targetFolder)) {
          fs.mkdirSync(targetFolder, { recursive: true });
        }

        // Đảm bảo tên file an toàn trong thư mục đích
        const safeName = path.basename(filename).replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
        const finalPath = path.join(targetFolder, safeName.endsWith('.md') ? safeName : `${safeName}.md`);

        fs.writeFileSync(finalPath, content, 'utf8');

        // Chạy build-data.js đồng bộ lại database
        exec('node app/build-data.js', { cwd: ROOT }, (buildErr) => {
          if (buildErr) {
            console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
          }
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({
            success: true,
            filePath: path.relative(ROOT, finalPath)
          }));
        });
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Lỗi lưu bài học: ' + err.message }));
      }
    });
    return;
  }

  // API 3: Cập nhật nội dung bài viết hiện tại (In-place Editor)
  if (reqPath === '/api/update-article' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const { relPath, content } = payload;
        if (!relPath || typeof content !== 'string') {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Thiếu đường dẫn bài viết hoặc nội dung.' }));
        }

        const safeRel = path.normalize(relPath).replace(/^(\.\.[\/\\])+/, '');
        const targetPath = path.join(ROOT, safeRel);

        // Kiểm tra an toàn: chỉ cho phép ghi đè các file trong thư mục kinh-nghiem, sua-loi, hoc-hoi, ca-nhan
        const allowedDirs = ['kinh-nghiem', 'sua-loi', 'hoc-hoi', 'ca-nhan'];
        const isAllowed = allowedDirs.some(dir => targetPath.startsWith(path.join(ROOT, dir)));
        if (!isAllowed) {
          res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Không có quyền chỉnh sửa đường dẫn này.' }));
        }

        fs.writeFileSync(targetPath, content, 'utf8');

        // Chạy build-data.js đồng bộ lại data.js
        exec('node app/build-data.js', { cwd: ROOT }, (buildErr) => {
          if (buildErr) {
            console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
          }
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({
            success: true,
            message: 'Đã lưu và đồng bộ thành công!'
          }));
        });
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Lỗi cập nhật bài viết: ' + err.message }));
      }
    });
    return;
  }

  // API 4: Tạo bài viết mới theo Category & Template
  if (reqPath === '/api/create-article' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const { category, title } = payload;
        if (!category || !title) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Vui lòng cung cấp danh mục và tiêu đề bài viết.' }));
        }

        const allowedDirs = {
          'kinh-nghiem': { prefix: 'KN', dir: 'kinh-nghiem' },
          'sua-loi': { prefix: 'SL', dir: 'sua-loi' },
          'hoc-hoi': { prefix: 'HH', dir: 'hoc-hoi' }
        };

        const catInfo = allowedDirs[category];
        if (!catInfo) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Danh mục không hợp lệ.' }));
        }

        const catDirPath = path.join(ROOT, catInfo.dir);
        if (!fs.existsSync(catDirPath)) fs.mkdirSync(catDirPath, { recursive: true });

        // Tìm mã số tiếp theo (hỗ trợ cả KN lẫn CD cũ)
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

        // Tạo slug từ tiêu đề
        const slug = title.toLowerCase()
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '')
          .slice(0, 50);

        const filename = `${catInfo.prefix.toLowerCase()}-${nextNum}-${slug || 'bai-moi'}.md`;
        const filePath = path.join(catDirPath, filename);

        // Đọc Template mẫu
        const templatePath = path.join(catDirPath, 'TEMPLATE.md');
        let initialContent = '';
        if (fs.existsSync(templatePath)) {
          initialContent = fs.readFileSync(templatePath, 'utf8');
          // Thay thế tiêu đề và mã bài
          const today = new Date().toISOString().slice(0, 10);
          initialContent = initialContent
            .replace(/\[MÃ_BÀI\]|\[MÃ_CHỦ_ĐỀ\]|\[MÃ_LỖI\]/g, nextId)
            .replace(/\[TIÊU ĐỀ.*?\]|\[TÊN CÔNG NGHỆ.*?\]|\[TÊN LỖI.*?\]/g, title)
            .replace(/YYYY-MM-DD/g, today);
        } else {
          initialContent = `# ${title}\n\n> **Mã:** \`${nextId}\`  \n\n---\n\n## 1. Nội dung\n- Ghi chép tại đây...`;
        }

        fs.writeFileSync(filePath, initialContent, 'utf8');

        // Đồng bộ dữ liệu
        exec('node app/build-data.js', { cwd: ROOT }, (buildErr) => {
          if (buildErr) console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({
            success: true,
            id: nextId,
            path: path.relative(ROOT, filePath).replace(/\\/g, '/'),
            content: initialContent
          }));
        });
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Lỗi tạo bài viết: ' + err.message }));
      }
    });
    return;
  }

  // API 5: Xóa bài viết và tự động tịnh tiến dời số thứ tự (Renumbering)
  if (reqPath === '/api/delete-article' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const { relPath } = payload;
        if (!relPath) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Thiếu đường dẫn file cần xóa.' }));
        }

        const safeRel = path.normalize(relPath).replace(/^(\.\.[\/\\])+/, '');
        const targetPath = path.join(ROOT, safeRel);

        const allowedDirs = ['kinh-nghiem', 'sua-loi', 'hoc-hoi'];
        const matchedDir = allowedDirs.find(dir => targetPath.startsWith(path.join(ROOT, dir)));
        if (!matchedDir) {
          res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Không được phép xóa file ngoài các thư mục chuyên đề.' }));
        }

        if (!fs.existsSync(targetPath)) {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'File bài viết không tồn tại.' }));
        }

        // Xóa file mục tiêu
        fs.unlinkSync(targetPath);
        console.log(`[DELETE] Đã xóa bài viết: ${safeRel}`);

        // Tự động sắp xếp lại số thứ tự (1, 2, 3...) cho các bài còn lại trong thư mục đó
        const dirFullPath = path.join(ROOT, matchedDir);
        const prefixMap = {
          'kinh-nghiem': 'kn',
          'sua-loi': 'sl',
          'hoc-hoi': 'hh'
        };
        const prefix = prefixMap[matchedDir] || 'kn';
        const prefixUpper = prefix.toUpperCase();

        // Đọc tất cả các file markdown trong thư mục
        const allFiles = fs.readdirSync(dirFullPath).filter(f => f.endsWith('.md') && f.toLowerCase() !== 'template.md');
        
        // Trích xuất số thứ tự hiện tại và parse danh sách
        const fileList = [];
        const fileRegex = new RegExp(`^${prefix}-(\\d+)-(.*)\\.md$`, 'i');

        allFiles.forEach(f => {
          const m = f.match(fileRegex);
          if (m) {
            fileList.push({
              oldFileName: f,
              num: parseInt(m[1], 10),
              slug: m[2]
            });
          }
        });

        // Sắp xếp tăng dần theo số thứ tự cũ
        fileList.sort((a, b) => a.num - b.num);

        // Đổi tên file và cập nhật nội dung header Markdown theo số thứ tự liên tục 1, 2, 3...
        fileList.forEach((item, index) => {
          const newNumVal = index + 1;
          const newNumStr = String(newNumVal).padStart(3, '0');
          const newId = `${prefixUpper}-${newNumStr}`;
          const newFileName = `${prefix}-${newNumStr}-${item.slug}.md`;
          
          const oldFilePath = path.join(dirFullPath, item.oldFileName);
          const newFilePath = path.join(dirFullPath, newFileName);

          // Cập nhật nội dung bên trong file (Mã ID và Tiêu đề # [MÃ])
          if (fs.existsSync(oldFilePath)) {
            let content = fs.readFileSync(oldFilePath, 'utf8');
            const oldIdRegex = new RegExp(`\\[${prefixUpper}-\\d+\\]`, 'gi');
            content = content.replace(oldIdRegex, `[${newId}]`);

            const blockquoteCodeRegex = new RegExp(`>\\s*\\*\\*Mã:\\*\\*\\s*\`?${prefixUpper}-\\d+\`?`, 'gi');
            content = content.replace(blockquoteCodeRegex, `> **Mã:** \`${newId}\``);

            fs.writeFileSync(oldFilePath, content, 'utf8');

            if (item.oldFileName !== newFileName) {
              fs.renameSync(oldFilePath, newFilePath);
              console.log(`[RENUMBER] ${item.oldFileName} -> ${newFileName} (ID: ${newId})`);
            }
          }
        });

        // Cập nhật lại README.md nếu có
        try {
          const readmePath = path.join(ROOT, 'README.md');
          if (fs.existsSync(readmePath)) {
            let readme = fs.readFileSync(readmePath, 'utf8');
            const deletedBase = path.basename(safeRel);
            // Xóa dòng chứa file đã xóa trong bảng
            readme = readme.split('\n').filter(line => !line.includes(deletedBase)).join('\n');
            fs.writeFileSync(readmePath, readme, 'utf8');
          }
        } catch (e) {
          console.warn('[WARN] Lỗi cập nhật README.md sau khi xóa:', e);
        }

        // Đồng bộ dữ liệu data.js
        exec('node app/build-data.js', { cwd: ROOT }, (buildErr) => {
          if (buildErr) console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({
            success: true,
            message: 'Đã xóa bài viết và tự động tịnh tiến lại số thứ tự thành công!'
          }));
        });
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Lỗi xóa bài viết: ' + err.message }));
      }
    });
    return;
  }

  // API 6: Lấy lịch sử cập nhật của bài viết từ Git log
  if (reqPath.startsWith('/api/article-history') && req.method === 'GET') {
    const urlObj = new URL(req.url, `http://localhost:${PORT}`);
    const relPath = urlObj.searchParams.get('path');
    if (!relPath) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'Thiếu tham số path.' }));
    }

    const safeRel = path.normalize(relPath).replace(/^(\.\.[\/\\])+/, '');
    const targetPath = path.join(ROOT, safeRel);

    // Lấy thông tin ngày file hệ thống (mtime, birthtime) làm fallback
    let stats = null;
    try {
      if (fs.existsSync(targetPath)) {
        stats = fs.statSync(targetPath);
      }
    } catch (e) {}

    // Lấy git log của file
    const gitCmd = `git log --follow --format="%H|%ad|%an|%s" --date=iso "${safeRel.replace(/\\/g, '/')}"`;
    exec(gitCmd, { cwd: ROOT }, (err, stdout) => {
      const history = [];
      if (!err && stdout && stdout.trim()) {
        const lines = stdout.trim().split('\n');
        lines.forEach(line => {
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

      // Nếu không có commit git nào cho file (file mới tạo hoặc chưa commit), dùng thời gian file
      if (history.length === 0 && stats) {
        history.push({
          commit: 'local',
          date: stats.mtime.toISOString(),
          author: 'DevSpace User',
          message: 'Tạo / Cập nhật gần nhất trên máy cục bộ'
        });
      }

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({
        success: true,
        path: safeRel,
        history,
        fileStats: stats ? {
          created: stats.birthtime,
          modified: stats.mtime
        } : null
      }));
    });
    return;
  }

  // API 7: Server-Sent Events (SSE) để tự động reload/đồng bộ khi markdown thay đổi
  if (reqPath === '/api/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });
    res.write('data: {"connected":true}\n\n');
    sseClients.push(res);
    req.on('close', () => {
      sseClients = sseClients.filter(c => c !== res);
    });
    return;
  }

  // Phục vụ file tĩnh (HTML, CSS, JS, Markdown)
  let staticPath = reqPath;
  if (staticPath === '/') staticPath = '/index.html';

  const filePath = path.join(APP_DIR, staticPath);
  const ext = path.extname(filePath).toLowerCase();

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found: ' + reqPath);
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(data);
  });
});

process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('[UNHANDLED REJECTION]:', reason);
});

server.listen(PORT, () => {
  const url = `http://localhost:${PORT}/`;
  console.log(`\n🚀 CẨM NANG LÀM VIỆC & YOUTUBE HUB ĐANG CHẠY TẠI: ${url}`);
  console.log(`💡 Mẹo: Nhấn Ctrl + C để dừng server.\n`);
});
