/**
 * Helper tải nội dung bài viết theo cơ chế lazy-load từ app/articles/<ID>.json
 * và kiểm tra môi trường chạy (Local Server vs Static Hosting).
 */
(function (global) {
  const DevVault = (global.DevVault = global.DevVault || {});

  DevVault.isLocalServer = function () {
    const host = global.location && global.location.hostname;
    return host === 'localhost' || host === '127.0.0.1';
  };

  const pendingFetches = new Map();

  DevVault.loadArticleContent = async function (item) {
    if (!item) return '';
    if (typeof item.content === 'string' && item.content.length > 0) {
      return item.content;
    }
    if (pendingFetches.has(item.id)) {
      return pendingFetches.get(item.id);
    }

    const promise = fetch(`articles/${encodeURIComponent(item.id)}.json`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        item.content = data.content || '';
        return item.content;
      })
      .catch(err => {
        console.warn(`[LazyLoad] Không thể tải nội dung bài ${item.id}:`, err);
        return item.summary || '';
      })
      .finally(() => {
        pendingFetches.delete(item.id);
      });

    pendingFetches.set(item.id, promise);
    return promise;
  };
})(window);
