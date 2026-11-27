const fs = require('fs');
const path = require('path');

/**
 * Đọc Gemini API Key từ file .env ở thư mục gốc nếu có.
 * @param {string} rootDir
 * @returns {string}
 */
function getEnvApiKey(rootDir) {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return '';

  try {
    const content = fs.readFileSync(envPath, 'utf8');
    const match = content.match(/^GEMINI_API_KEY=(.+)$/m);
    if (!match) return '';
    return match[1].trim().replace(/^["']|["']$/g, '');
  } catch (err) {
    console.error(`[ENV] Không thể đọc file .env: ${err.message}`);
    return '';
  }
}

module.exports = { getEnvApiKey };
