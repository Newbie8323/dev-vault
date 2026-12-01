const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadBrowserScript(relPath, sandbox = {}) {
  const code = fs.readFileSync(path.join(__dirname, '..', relPath), 'utf8');
  const context = vm.createContext({
    console,
    Date,
    Math,
    JSON,
    Map,
    Set,
    Array,
    String,
    Boolean,
    ...sandbox
  });
  vm.runInContext(code, context, { filename: relPath });
  return context;
}

test('markdown-utils: escapeHtml escapes special characters and handles nullish', () => {
  const ctx = loadBrowserScript('app/js/markdown-utils.js');
  assert.equal(ctx.escapeHtml(null), '');
  assert.equal(ctx.escapeHtml(undefined), '');
  assert.equal(
    ctx.escapeHtml('<script>alert("xss" & \'test\')</script>'),
    '&lt;script&gt;alert(&quot;xss&quot; &amp; &#39;test&#39;)&lt;/script&gt;'
  );
});

test('rag-search: tokenizeText normalizes Vietnamese accents and filters short tokens', () => {
  const ctx = loadBrowserScript('app/js/rag-search.js', { window: {} });
  const tokens = ctx.tokenizeText('Tối ưu hóa Google Ads & AI!');
  assert.deepEqual(Array.from(tokens), ['toi', 'uu', 'hoa', 'google', 'ads', 'ai']);
});

test('rag-search: searchVaultBM25 ranks matching articles and respects limit', () => {
  const articles = [
    { id: 'kn-001', title: 'Google Ads Search', topic: 'Ads', tags: ['google-ads'], summary: 'Chạy quảng cáo tìm kiếm' },
    { id: 'hh-001', title: 'Khái niệm AI', topic: 'AI', tags: ['llm', 'rag'], summary: 'Vector database và RAG' },
    { id: 'sl-001', title: 'Fix lỗi Docker', topic: 'DevOps', tags: ['docker'], summary: 'Lỗi port binding' }
  ];
  const ctx = loadBrowserScript('app/js/rag-search.js', {
    window: { ARTICLES_DATABASE: articles }
  });

  assert.deepEqual(Array.from(ctx.searchVaultBM25('')), []);
  const results = ctx.searchVaultBM25('quảng cáo google ads', 2);
  assert.equal(results.length, 1);
  assert.equal(results[0].id, 'kn-001');
});

test('spaced-repetition: toggleReviewQueue and markArticleReviewed update queue state', () => {
  const store = new Map();
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v))
  };
  const ctx = loadBrowserScript('app/js/spaced-repetition.js', {
    localStorage,
    window: {}
  });

  assert.equal(ctx.isArticleInReviewQueue('kn-001'), false);
  assert.equal(ctx.toggleReviewQueue('kn-001'), true);
  assert.equal(ctx.isArticleInReviewQueue('kn-001'), true);

  ctx.markArticleReviewed('kn-001', true);
  ctx.markArticleReviewed('kn-001', true);
  let q = ctx.getReviewQueue();
  assert.equal(q['kn-001'].reps, 2);
  assert.equal(q['kn-001'].interval, 3);

  ctx.markArticleReviewed('kn-001', false);
  q = ctx.getReviewQueue();
  assert.equal(q['kn-001'].reps, 0);
  assert.equal(q['kn-001'].interval, 1);

  assert.equal(ctx.toggleReviewQueue('kn-001'), false);
  assert.equal(ctx.isArticleInReviewQueue('kn-001'), false);
});

test('rag-search: handles empty database and unmatched queries gracefully', () => {
  const ctxEmpty = loadBrowserScript('app/js/rag-search.js', { window: {} });
  assert.deepEqual(Array.from(ctxEmpty.searchVaultBM25('google ads')), []);
  assert.deepEqual(Array.from(ctxEmpty.tokenizeText('   !@#$%   ')), []);

  const ctxWithData = loadBrowserScript('app/js/rag-search.js', {
    window: { ARTICLES_DATABASE: [{ id: 'a1', title: 'Test', tags: [] }] }
  });
  assert.deepEqual(Array.from(ctxWithData.searchVaultBM25('khong-ton-tai-xyz')), []);
});
