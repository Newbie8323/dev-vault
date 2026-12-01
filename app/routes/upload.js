const fs = require('fs');
const path = require('path');
const { readJsonBody, sendJson } = require('../lib/http-utils');

const ALLOWED_MIME = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif'
};

async function handleUploadImage(req, res, { appDir }) {
  try {
    const body = await readJsonBody(req, 8 * 1024 * 1024);
    const dataUrl = body?.dataUrl || '';
    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      return sendJson(res, 400, { success: false, error: 'Định dạng ảnh base64 không hợp lệ.' });
    }
    const ext = ALLOWED_MIME[match[1].toLowerCase()];
    if (!ext) {
      return sendJson(res, 400, { success: false, error: 'Chỉ hỗ trợ PNG, JPG, WEBP, GIF.' });
    }
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 5 * 1024 * 1024) {
      return sendJson(res, 400, { success: false, error: 'Ảnh vượt quá giới hạn 5MB.' });
    }

    const assetsDir = path.join(appDir, 'assets');
    if (!fs.existsSync(assetsDir)) {
      fs.mkdirSync(assetsDir, { recursive: true });
    }

    const rawBase = String(body?.filename || 'pasted-image')
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 40) || 'image';
    const fileName = `${Date.now()}-${rawBase}.${ext}`;
    fs.writeFileSync(path.join(assetsDir, fileName), buffer);

    return sendJson(res, 200, { success: true, url: `assets/${fileName}` });
  } catch (err) {
    return sendJson(res, 500, { success: false, error: err.message });
  }
}

module.exports = { handleUploadImage };
