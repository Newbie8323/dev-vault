/**
 * Lightweight BM25 / TF-IDF local search over DevVault articles for Vault-wide AI RAG.
 */

function tokenizeText(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s_-]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2);
}

function searchVaultBM25(query, limit = 4) {
  const articles = window.ARTICLES_DATABASE || [];
  const qTokens = tokenizeText(query);
  if (qTokens.length === 0 || articles.length === 0) return [];

  const docs = articles.map(a => {
    const text = `${a.id} ${a.title} ${a.topic || ''} ${(a.tags || []).join(' ')} ${a.summary || ''}`;
    const tokens = tokenizeText(text);
    const freq = new Map();
    tokens.forEach(t => freq.set(t, (freq.get(t) || 0) + 1));
    return { article: a, length: tokens.length || 1, freq };
  });

  const avgDl = docs.reduce((s, d) => s + d.length, 0) / docs.length;
  const k1 = 1.5;
  const b = 0.75;

  const scored = docs.map(doc => {
    let score = 0;
    for (const term of qTokens) {
      const df = docs.filter(d => d.freq.has(term)).length;
      if (df === 0) continue;
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      const tf = doc.freq.get(term) || 0;
      if (tf > 0) {
        score += idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (doc.length / avgDl))));
      }
    }
    return { article: doc.article, score };
  });

  return scored
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => x.article);
}
