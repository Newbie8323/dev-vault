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

  // API 0: Lấy API Key từ .env (nếu frontend chưa lưu)
  if (reqPath === '/api/config/gemini-key' && req.method === 'GET') {
    const key = getEnvApiKey();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ key }));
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

server.listen(PORT, () => {
  const url = `http://localhost:${PORT}/`;
  console.log(`\n🚀 CẨM NANG LÀM VIỆC & YOUTUBE HUB ĐANG CHẠY TẠI: ${url}`);
  console.log(`💡 Mẹo: Nhấn Ctrl + C để dừng server.\n`);
});
