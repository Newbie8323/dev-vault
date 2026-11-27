const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

describe('build-data.js pipeline', () => {
  it('chạy build-data.js thành công và sinh ra data.js hợp lệ với ID không trùng', () => {
    execFileSync(process.execPath, [path.join(ROOT, 'app', 'build-data.js')], {
      cwd: ROOT,
      encoding: 'utf8'
    });

    const dataPath = path.join(ROOT, 'app', 'data.js');
    assert.ok(fs.existsSync(dataPath), 'app/data.js phải tồn tại');

    const content = fs.readFileSync(dataPath, 'utf8');
    const match = content.match(/window\.ARTICLES_DATABASE\s*=\s*(\[[\s\S]*\]);/);
    assert.ok(match, 'data.js phải chứa window.ARTICLES_DATABASE');

    const articles = JSON.parse(match[1]);
    assert.ok(articles.length > 0, 'Phải có ít nhất 1 bài viết');

    const ids = articles.map(a => a.id);
    assert.equal(new Set(ids).size, ids.length, 'Không được có ID trùng lặp');
  });
});
