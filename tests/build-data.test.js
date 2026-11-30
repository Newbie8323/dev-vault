const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const BUILD_SCRIPT = path.join(ROOT_DIR, 'app', 'build-data.js');
const DATA_FILE = path.join(ROOT_DIR, 'app', 'data.js');

test('build-data.js generates valid data.js without duplicate IDs', () => {
  execFileSync(process.execPath, [BUILD_SCRIPT], { cwd: ROOT_DIR, stdio: 'pipe' });
  assert.ok(fs.existsSync(DATA_FILE), 'app/data.js must exist after build');

  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const match = raw.match(/window\.ARTICLES_DATABASE\s*=\s*(\[[\s\S]*?\]);/);
  assert.ok(match, 'window.ARTICLES_DATABASE array must be present in data.js');

  const articles = JSON.parse(match[1]);
  assert.ok(Array.isArray(articles) && articles.length > 0, 'articles must be a non-empty array');

  const ids = new Set();
  for (const item of articles) {
    assert.ok(item.id && typeof item.id === 'string', 'article.id must be a non-empty string');
    assert.ok(!ids.has(item.id), `duplicate article.id found: ${item.id}`);
    ids.add(item.id);
    assert.ok(item.title && typeof item.title === 'string', `article ${item.id} must have a title`);
    assert.ok(Array.isArray(item.tags), `article ${item.id} must have a tags array`);
  }
});
