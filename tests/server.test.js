const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const { createAppServer } = require('../app/server');

function request(port, method, path, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: '127.0.0.1',
      port,
      path,
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {}
    }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch {}
        resolve({ status: res.statusCode, headers: res.headers, text: data, json });
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

test('Server API & Static routes', async (t) => {
  const { server } = createAppServer({ port: 0 });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  t.after(() => new Promise(resolve => server.close(resolve)));

  await t.test('GET / trả về index.html', async () => {
    const res = await request(port, 'GET', '/');
    assert.strictEqual(res.status, 200);
    assert.match(res.headers['content-type'], /text\/html/);
  });

  await t.test('GET /data.js trả về file dữ liệu nhẹ', async () => {
    const res = await request(port, 'GET', '/data.js');
    assert.strictEqual(res.status, 200);
    assert.match(res.text, /window\.ARTICLES_DATABASE/);
  });

  await t.test('POST /api/youtube/transcript từ chối URL không hợp lệ (400)', async () => {
    const res = await request(port, 'POST', '/api/youtube/transcript', { url: 'not-a-valid-youtube-url' });
    assert.strictEqual(res.status, 400);
    assert.ok(res.json.error);
  });

  await t.test('POST /api/update-article chặn đường dẫn ngoài whitelist (403)', async () => {
    const res = await request(port, 'POST', '/api/update-article', {
      relPath: 'app/server.js',
      content: '// hacked'
    });
    assert.strictEqual(res.status, 403);
    assert.ok(res.json.error);
  });

  await t.test('GET /api/article-history trả về 400 khi thiếu path', async () => {
    const res = await request(port, 'GET', '/api/article-history');
    assert.strictEqual(res.status, 400);
    assert.ok(res.json.error);
  });
});
