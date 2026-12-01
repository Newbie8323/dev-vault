/**
 * Spaced Repetition (SM-2 inspired) review queue stored in localStorage.
 */

const SR_STORAGE_KEY = 'devvault_sr_queue';

function getReviewQueue() {
  try {
    return JSON.parse(localStorage.getItem(SR_STORAGE_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

function saveReviewQueue(queue) {
  localStorage.setItem(SR_STORAGE_KEY, JSON.stringify(queue));
}

function isArticleInReviewQueue(id) {
  const q = getReviewQueue();
  return Boolean(q[id]);
}

function toggleReviewQueue(id) {
  if (!id) return false;
  const q = getReviewQueue();
  if (q[id]) {
    delete q[id];
    saveReviewQueue(q);
    if (typeof showToast === 'function') showToast(`Đã bỏ [${id}] khỏi lịch ôn tập`, 'info');
    return false;
  }
  q[id] = {
    interval: 1,
    reps: 0,
    nextReview: Date.now()
  };
  saveReviewQueue(q);
  if (typeof showToast === 'function') showToast(`Đã thêm [${id}] vào lịch ôn tập`, 'success');
  return true;
}

function markArticleReviewed(id, remembered = true) {
  const q = getReviewQueue();
  const entry = q[id] || { interval: 1, reps: 0, nextReview: Date.now() };
  if (remembered) {
    entry.reps += 1;
    entry.interval = entry.reps === 1 ? 1 : entry.reps === 2 ? 3 : Math.round(entry.interval * 2.2);
  } else {
    entry.reps = 0;
    entry.interval = 1;
  }
  entry.nextReview = Date.now() + entry.interval * 24 * 60 * 60 * 1000;
  q[id] = entry;
  saveReviewQueue(q);
}

function getDueReviewArticles() {
  const q = getReviewQueue();
  const now = Date.now();
  const articles = window.ARTICLES_DATABASE || [];
  return articles.filter(a => q[a.id] && q[a.id].nextReview <= now);
}

function renderSpacedRepetitionWidget(containerEl) {
  if (!containerEl) return;
  const due = getDueReviewArticles();
  if (due.length === 0) {
    containerEl.innerHTML = `
      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
        <div class="flex items-center justify-between mb-1">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <i class="fa-solid fa-brain text-indigo-500 mr-1.5"></i>Hôm nay nên xem lại
          </h3>
        </div>
        <p class="text-xs text-slate-400">Chưa có bài nào đến hạn ôn tập. Hãy bấm nút "Ôn tập" ở bài viết để thêm vào lịch.</p>
      </div>
    `;
    return;
  }

  containerEl.innerHTML = `
    <div class="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/20 p-4">
      <div class="flex items-center justify-between mb-2.5">
        <h3 class="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <i class="fa-solid fa-brain mr-1.5"></i>Hôm nay nên xem lại (${due.length})
        </h3>
      </div>
      <div class="space-y-2">
        ${due.slice(0, 4).map(a => `
          <div class="flex items-center justify-between gap-2 bg-white dark:bg-slate-900 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800">
            <button type="button" onclick="openArticleFromHome('${a.id}')" class="text-left text-xs font-medium text-slate-800 dark:text-slate-100 hover:text-blue-600 truncate flex-1">
              [${escapeHtml(a.id)}] ${escapeHtml(a.title)}
            </button>
            <button type="button" onclick="markArticleReviewed('${a.id}', true); renderSpacedRepetitionWidget(document.getElementById('homeSpacedRepetitionWidget')); showToast('Đã ghi nhận ôn tập [${a.id}]', 'success');"
              class="px-2 py-1 rounded text-[11px] font-medium bg-emerald-600 hover:bg-emerald-700 text-white shrink-0">
              Đã nhớ
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
