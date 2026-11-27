const https = require('https');

/**
 * Trích xuất YouTube video ID từ URL hoặc ID thuần.
 * @param {string} urlOrId
 * @returns {string|null}
 */
function extractVideoId(urlOrId) {
  if (!urlOrId) return null;
  const str = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
  const match = str.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|live\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? match[1] : null;
}

/**
 * Lấy metadata video qua oEmbed API chính thức của YouTube.
 * @param {string} videoId
 * @returns {Promise<{title: string, author: string, thumbnail: string}>}
 */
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

module.exports = { extractVideoId, fetchVideoMeta };
