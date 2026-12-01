const fs = require('fs');
const os = require('os');
const path = require('path');
const { exec } = require('child_process');
const { YoutubeTranscript } = require('youtube-transcript');
const { extractVideoId, fetchVideoMeta } = require('../lib/youtube');
const { readJsonBody, sendJson } = require('../lib/http-utils');

function fetchViaYtDlp(vid) {
  const ytdlpPath = path.join(
    process.env.LOCALAPPDATA || '',
    'Microsoft', 'WinGet', 'Packages',
    'yt-dlp.yt-dlp_Microsoft.Winget.Source_8wekyb3d8bbwe', 'yt-dlp.exe'
  );
  const ytdlpExe = fs.existsSync(ytdlpPath) ? ytdlpPath : 'yt-dlp';

  return new Promise((resolve) => {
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
}

async function fetchPreferredTranscript(vid) {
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
}

/**
 * Route xử lý /api/youtube/transcript
 */
async function handleYoutubeTranscript(req, res) {
  try {
    const payload = await readJsonBody(req);
    const videoId = extractVideoId(payload.url || payload.videoId);
    if (!videoId) {
      return sendJson(res, 400, { error: 'Đường link YouTube không hợp lệ.' });
    }

    const [meta, transcripts] = await Promise.all([
      fetchVideoMeta(videoId),
      fetchPreferredTranscript(videoId)
    ]);

    sendJson(res, 200, {
      videoId,
      title: meta.title,
      author: meta.author,
      thumbnail: meta.thumbnail,
      items: transcripts.map(t => ({
        text: t.text,
        offset: Math.round(t.offset / 1000),
        duration: Math.round(t.duration / 1000)
      }))
    });
  } catch (err) {
    sendJson(res, 500, { error: 'Lỗi máy chủ: ' + err.message });
  }
}

/**
 * Route xử lý /api/save-lesson
 */
async function handleSaveLesson(req, res, { rootDir }) {
  try {
    const payload = await readJsonBody(req);
    const { filename, content, targetDir } = payload;
    if (!filename || !content) {
      return sendJson(res, 400, { error: 'Thiếu tên file hoặc nội dung bài học.' });
    }

    const allowedSaveDirs = ['hoc-hoi', 'kinh-nghiem', 'sua-loi', 'ca-nhan'];
    const safeDir = allowedSaveDirs.includes(targetDir) ? targetDir : 'hoc-hoi';
    const targetFolder = path.join(rootDir, safeDir);
    if (!fs.existsSync(targetFolder)) {
      fs.mkdirSync(targetFolder, { recursive: true });
    }

    const safeName = path.basename(filename).replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
    const finalPath = path.join(targetFolder, safeName.endsWith('.md') ? safeName : `${safeName}.md`);

    fs.writeFileSync(finalPath, content, 'utf8');

    exec('node app/build-data.js', { cwd: rootDir }, (buildErr) => {
      if (buildErr) {
        console.error('[ERROR] Lỗi khi chạy build-data.js:', buildErr);
      }
      sendJson(res, 200, {
        success: true,
        filePath: path.relative(rootDir, finalPath)
      });
    });
  } catch (err) {
    sendJson(res, 500, { error: 'Lỗi lưu bài học: ' + err.message });
  }
}

module.exports = { handleYoutubeTranscript, handleSaveLesson };
