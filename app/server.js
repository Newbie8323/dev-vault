/**
 * LOCAL SERVER & YOUTUBE LEARNING HUB API
 * Tự động chạy live server ở cổng 3000 và phục vụ API bóc tách video
 * Chạy: node app/server.js
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { getEnvApiKey: readEnvApiKey } = require('./lib/env');
const { handleAiChat } = require('./routes/ai');
const { handleYoutubeTranscript, handleSaveLesson } = require('./routes/youtube');
const {
  handleUpdateArticle,
  handleCreateArticle,
  handleDeleteArticle,
  handleArticleHistory
} = require('./routes/articles');
const { createEventsManager } = require('./routes/events');
const { handleUploadImage } = require('./routes/upload');

const PORT = process.env.PORT || 3000;
const APP_DIR = __dirname;
const ROOT = path.resolve(__dirname, '..');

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

function createAppServer({ rootDir = ROOT, appDir = APP_DIR, port = PORT } = {}) {
  const getEnvApiKey = () => readEnvApiKey(rootDir);
  const { notifyClients, handleEvents } = createEventsManager();

  const server = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const parsedUrl = new URL(req.url, `http://localhost:${port}`);
    const reqPath = decodeURI(parsedUrl.pathname);

    if (reqPath === '/api/ai/chat' && req.method === 'POST') {
      return handleAiChat(req, res, { getEnvApiKey });
    }
    if (reqPath === '/api/youtube/transcript' && req.method === 'POST') {
      return handleYoutubeTranscript(req, res);
    }
    if (reqPath === '/api/save-lesson' && req.method === 'POST') {
      return handleSaveLesson(req, res, { rootDir });
    }
    if (reqPath === '/api/update-article' && req.method === 'POST') {
      return handleUpdateArticle(req, res, { rootDir });
    }
    if (reqPath === '/api/create-article' && req.method === 'POST') {
      return handleCreateArticle(req, res, { rootDir });
    }
    if (reqPath === '/api/delete-article' && req.method === 'POST') {
      return handleDeleteArticle(req, res, { rootDir });
    }
    if (reqPath === '/api/upload-image' && req.method === 'POST') {
      return handleUploadImage(req, res, { appDir });
    }
    if (reqPath.startsWith('/api/article-history') && req.method === 'GET') {
      return handleArticleHistory(req, res, { rootDir, port });
    }
    if (reqPath === '/api/events') {
      return handleEvents(req, res);
    }

    let staticPath = reqPath === '/' ? '/index.html' : reqPath;
    const filePath = path.resolve(appDir, '.' + staticPath);
    if (!filePath.startsWith(appDir + path.sep) && filePath !== appDir) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }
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

  return { server, notifyClients };
}

function startWatcher(rootDir, notifyClients) {
  let buildDebounceTimer = null;
  const watchDirs = ['kinh-nghiem', 'sua-loi', 'hoc-hoi', 'ca-nhan'];
  watchDirs.forEach(dirName => {
    const targetDir = path.join(rootDir, dirName);
    if (fs.existsSync(targetDir)) {
      fs.watch(targetDir, { recursive: true }, (eventType, filename) => {
        if (!filename || !filename.endsWith('.md')) return;
        clearTimeout(buildDebounceTimer);
        buildDebounceTimer = setTimeout(() => {
          console.log(`[WATCHER] Phát hiện thay đổi trong ${filename}, đang đồng bộ data.js...`);
          exec('node app/build-data.js', { cwd: rootDir }, (err, stdout, stderr) => {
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
}

if (require.main === module) {
  const { server, notifyClients } = createAppServer();
  startWatcher(ROOT, notifyClients);

  process.on('uncaughtException', (err) => {
    console.error('[UNCAUGHT EXCEPTION]:', err);
  });

  process.on('unhandledRejection', (reason) => {
    console.error('[UNHANDLED REJECTION]:', reason);
  });

  server.listen(PORT, () => {
    const url = `http://localhost:${PORT}/`;
    console.log(`\n🚀 CẨM NANG LÀM VIỆC & YOUTUBE HUB ĐANG CHẠY TẠI: ${url}`);
    console.log(`💡 Mẹo: Nhấn Ctrl + C để dừng server.\n`);
  });
}

module.exports = { createAppServer };
