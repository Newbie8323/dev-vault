const https = require('https');
const { readJsonBody, sendJson } = require('../lib/http-utils');

/**
 * Route xử lý /api/ai/chat (Proxy gọi Gemini AI)
 */
async function handleAiChat(req, res, { getEnvApiKey }) {
  try {
    const key = getEnvApiKey();
    if (!key) {
      return sendJson(res, 500, { error: 'Chưa cấu hình GEMINI_API_KEY trong file .env của dự án.' });
    }

    const payload = await readJsonBody(req);
    const contents = payload.contents;
    if (!contents) {
      return sendJson(res, 400, { error: 'Thiếu trường contents trong payload.' });
    }

    const candidateModels = [payload.model, 'gemini-3.5-flash-lite', 'gemini-3.8-flash'].filter(Boolean);

    function trySend(models) {
      if (models.length === 0) {
        return sendJson(res, 503, { error: 'Các mô hình AI hiện đang quá tải, vui lòng thử lại sau giây lát.' });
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
        geminiRes.on('data', chunk => { resData += chunk; });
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
    sendJson(res, 500, { error: 'Lỗi máy chủ: ' + err.message });
  }
}

module.exports = { handleAiChat };
