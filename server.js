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

const PORT = 3000;
const ROOT = __dirname;

let sseClients = [];
function notifyClients(event, data) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  sseClients.forEach(client => {
    try { client.write(payload); } catch (e) {}
  });
}

// Watcher tự động chạy build-data.js khi các thư mục markdown thay đổi
let buildDebounceTimer = null;
const watchDirs = ['kinh-nghiem', 'sua-loi', 'hoc-hoi'];
watchDirs.forEach(dirName => {
  const targetDir = path.join(ROOT, dirName);
  if (fs.existsSync(targetDir)) {
    fs.watch(targetDir, { recursive: true }, (eventType, filename) => {
      if (!filename || !filename.endsWith('.md')) return;
      clearTimeout(buildDebounceTimer);
      buildDebounceTimer = setTimeout(() => {
        console.log(`[WATCHER] Phát hiện thay đổi trong ${filename}, đang đồng bộ data.js...`);
        exec('node build-data.js', { cwd: ROOT }, (err) => {
          if (!err) {
            console.log('[WATCHER] Đồng bộ thành công, gửi tín hiệu reload tới client.');
            notifyClients('reload', { file: filename });
          }
        });
      }, 300);
    });
  }
});

// Hàm đọc Gemini API Key từ file .env nếu có
function getEnvApiKey() {
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    try {
      const content = fs.readFileSync(envPath, 'utf8');
      const match = content.match(/^GEMINI_API_KEY=(.+)$/m);
      if (match) return match[1].trim();
    } catch (e) {}
  }
  return '';
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

// Trích xuất video ID từ nhiều định dạng URL YouTube
function extractVideoId(urlOrId) {
  if (!urlOrId) return null;
  const str = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
  const match = str.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? match[1] : null;
}

// Lấy thông tin tiêu đề qua oEmbed API chính thức của YouTube (nhẹ, nhanh, không cần API Key)
function fetchVideoMeta(videoId) {
  return new Promise((resolve) => {
    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
    https.get(oembedUrl, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({
            title: json.title || 'YouTube Video',
            author: json.author_name || 'YouTube Channel',
            thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
          });
        } catch {
          resolve({
            title: `YouTube Video (${videoId})`,
            author: 'YouTube',
            thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
          });
        }
      });
    }).on('error', () => {
      resolve({
        title: `YouTube Video (${videoId})`,
        author: 'YouTube',
        thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      });
    });
  });
}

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

        const [meta, transcripts] = await Promise.all([
          fetchVideoMeta(videoId),
          YoutubeTranscript.fetchTranscript(videoId).catch(err => {
            console.warn(`[WARN] Không thể lấy transcript cho ${videoId}:`, err.message);
            return [];
          })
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
        const { filename, content } = payload;
        if (!filename || !content) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Thiếu tên file hoặc nội dung bài học.' }));
        }

        // Đảm bảo tên file an toàn trong thư mục hoc-hoi/
        const safeName = path.basename(filename).replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
        const finalPath = path.join(ROOT, 'hoc-hoi', safeName.endsWith('.md') ? safeName : `${safeName}.md`);

        fs.writeFileSync(finalPath, content, 'utf8');

        // Chạy build-data.js đồng bộ lại database
        exec('node build-data.js', { cwd: ROOT }, (buildErr) => {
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

        // Kiểm tra an toàn: chỉ cho phép ghi đè các file trong thư mục kin-nghiem, sua-loi, hoc-hoi
        const allowedDirs = ['kinh-nghiem', 'sua-loi', 'hoc-hoi'];
        const isAllowed = allowedDirs.some(dir => targetPath.startsWith(path.join(ROOT, dir)));
        if (!isAllowed) {
          res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ error: 'Không có quyền chỉnh sửa đường dẫn này.' }));
        }

        fs.writeFileSync(targetPath, content, 'utf8');

        // Chạy build-data.js đồng bộ lại data.js
        exec('node build-data.js', { cwd: ROOT }, (buildErr) => {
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
        exec('node build-data.js', { cwd: ROOT }, (buildErr) => {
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

  // API 5: Server-Sent Events (SSE) để tự động reload/đồng bộ khi markdown thay đổi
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

  const filePath = path.join(ROOT, staticPath);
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
