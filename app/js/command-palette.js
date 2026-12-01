/**
 * Command Palette (Ctrl+K / Cmd+K) with Deep Search (articles, headings, #tag, cat:...) & Quick Actions.
 */

(function () {
  let isOpen = false;
  let selectedIndex = 0;
  let currentItems = [];

  function ensureModal() {
    let modal = document.getElementById('cmdPaletteModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'cmdPaletteModal';
    modal.className = 'fixed inset-0 z-[9990] hidden items-start justify-center pt-[12vh] bg-slate-950/60 backdrop-blur-xs px-4';
    modal.innerHTML = `
      <div class="w-full max-w-2xl rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden">
        <div class="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <i class="fa-solid fa-magnifying-glass text-slate-400 text-sm"></i>
          <input id="cmdPaletteInput" type="text" autocomplete="off"
            placeholder="Tìm bài viết, heading, #tag, cat:sua-loi hoặc gõ > lệnh..."
            class="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none" />
          <kbd class="px-1.5 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">ESC</kbd>
        </div>
        <div id="cmdPaletteList" class="max-h-[55vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70"></div>
        <div class="px-4 py-2 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>↑↓ di chuyển · Enter mở · #tag · cat:kinh-nghiem · > lệnh</span>
          <span>Ctrl+K</span>
        </div>
      </div>
    `;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCommandPalette();
    });
    document.body.appendChild(modal);

    const input = document.getElementById('cmdPaletteInput');
    input.addEventListener('input', () => {
      selectedIndex = 0;
      renderResults(input.value);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = Math.min(selectedIndex + 1, Math.max(0, currentItems.length - 1));
        highlightSelected();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = Math.max(selectedIndex - 1, 0);
        highlightSelected();
      } else if (e.key === 'Enter' && currentItems[selectedIndex]) {
        e.preventDefault();
        const item = currentItems[selectedIndex];
        closeCommandPalette();
        item.action();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeCommandPalette();
      }
    });
    return modal;
  }

  function getQuickActions() {
    return [
      { type: 'action', title: 'Bật / Tắt Zen Mode', subtitle: 'Đọc tập trung không thanh bên', icon: 'fa-expand', action: () => typeof toggleZenMode === 'function' && toggleZenMode() },
      { type: 'action', title: 'Đổi giao diện Sáng / Tối', subtitle: 'Chuyển Dark / Light mode', icon: 'fa-circle-half-stroke', action: () => typeof toggleTheme === 'function' && toggleTheme() },
      { type: 'action', title: 'Tạo bài viết mới', subtitle: 'Mở form tạo bài viết (Local Server)', icon: 'fa-plus', action: () => typeof openCreateArticleModal === 'function' && openCreateArticleModal() },
      { type: 'action', title: 'Export Backup Workspace (JSON)', subtitle: 'Sao lưu bài ghim, checklist, lịch ôn tập, YouTube', icon: 'fa-download', action: () => typeof exportWorkspaceState === 'function' && exportWorkspaceState() },
      { type: 'action', title: 'Import Backup Workspace (JSON)', subtitle: 'Khôi phục dữ liệu từ file JSON', icon: 'fa-upload', action: () => typeof importWorkspaceState === 'function' && importWorkspaceState() }
    ];
  }

  function buildResults(rawQuery) {
    const q = (rawQuery || '').trim();
    const articles = window.ARTICLES_DATABASE || [];
    const actions = getQuickActions();

    if (!q) {
      return [
        ...actions.slice(0, 3),
        ...articles.slice(0, 8).map(a => ({
          type: 'article',
          title: `[${a.id}] ${a.title}`,
          subtitle: `${a.category} · ${(a.tags || []).map(t => '#' + t).join(' ')}`,
          icon: 'fa-file-lines',
          action: () => typeof openArticleFromHome === 'function' && openArticleFromHome(a.id)
        }))
      ];
    }

    if (q.startsWith('>')) {
      const cmdQ = q.slice(1).trim().toLowerCase();
      return actions.filter(a => a.title.toLowerCase().includes(cmdQ) || a.subtitle.toLowerCase().includes(cmdQ));
    }

    const catMatch = q.match(/cat:([a-z0-9-]+)/i);
    const tagMatch = q.match(/#([a-z0-9-]+)/i);
    const cleanText = q.replace(/cat:[a-z0-9-]+/gi, '').replace(/#[a-z0-9-]+/gi, '').trim().toLowerCase();

    const results = [];
    for (const a of articles) {
      if (catMatch && !(a.path || '').toLowerCase().startsWith(catMatch[1].toLowerCase())) continue;
      if (tagMatch && !(a.tags || []).some(t => t.toLowerCase().includes(tagMatch[1].toLowerCase()))) continue;

      const haystack = `${a.id} ${a.title} ${a.topic || ''} ${(a.tags || []).join(' ')}`.toLowerCase();
      if (!cleanText || haystack.includes(cleanText)) {
        results.push({
          type: 'article',
          title: `[${a.id}] ${a.title}`,
          subtitle: `${a.category} · ${(a.tags || []).map(t => '#' + t).join(' ')}`,
          icon: 'fa-file-lines',
          action: () => typeof openArticleFromHome === 'function' && openArticleFromHome(a.id)
        });
      }

      if (cleanText.length >= 2 && Array.isArray(a.headings)) {
        for (const h of a.headings) {
          if (h.text.toLowerCase().includes(cleanText)) {
            results.push({
              type: 'heading',
              title: `${h.text}`,
              subtitle: `Heading H${h.level} trong [${a.id}] ${a.title}`,
              icon: 'fa-hashtag',
              action: async () => {
                if (typeof openArticleFromHome === 'function') {
                  await openArticleFromHome(a.id);
                  setTimeout(() => {
                    const els = document.querySelectorAll('#articleBody h1, #articleBody h2, #articleBody h3');
                    const target = Array.from(els).find(el => el.textContent.trim() === h.text);
                    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 180);
                }
              }
            });
          }
        }
      }
      if (results.length >= 25) break;
    }

    return results.slice(0, 20);
  }

  function renderResults(query) {
    const list = document.getElementById('cmdPaletteList');
    if (!list) return;
    currentItems = buildResults(query);
    if (currentItems.length === 0) {
      list.innerHTML = `<div class="px-4 py-8 text-center text-xs text-slate-400">Không tìm thấy kết quả phù hợp.</div>`;
      return;
    }
    list.innerHTML = currentItems.map((item, idx) => `
      <button type="button" data-cmd-idx="${idx}"
        class="w-full text-left px-4 py-2.5 flex items-center gap-3 transition-colors ${idx === selectedIndex ? 'bg-blue-50 dark:bg-blue-950/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}">
        <i class="fa-solid ${item.icon} text-xs ${item.type === 'action' ? 'text-amber-500' : item.type === 'heading' ? 'text-emerald-500' : 'text-blue-500'} w-4 text-center"></i>
        <div class="min-w-0 flex-1">
          <div class="text-xs font-medium text-slate-800 dark:text-slate-100 truncate">${escapeHtml(item.title)}</div>
          <div class="text-[11px] text-slate-400 truncate">${escapeHtml(item.subtitle)}</div>
        </div>
      </button>
    `).join('');

    list.querySelectorAll('[data-cmd-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cmd-idx'));
        const item = currentItems[idx];
        if (item) {
          closeCommandPalette();
          item.action();
        }
      });
    });
  }

  function highlightSelected() {
    const list = document.getElementById('cmdPaletteList');
    if (!list) return;
    list.querySelectorAll('[data-cmd-idx]').forEach((btn, idx) => {
      btn.classList.toggle('bg-blue-50', idx === selectedIndex);
      btn.classList.toggle('dark:bg-blue-950/50', idx === selectedIndex);
      if (idx === selectedIndex) btn.scrollIntoView({ block: 'nearest' });
    });
  }

  window.openCommandPalette = function () {
    const modal = ensureModal();
    isOpen = true;
    selectedIndex = 0;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    const input = document.getElementById('cmdPaletteInput');
    input.value = '';
    renderResults('');
    setTimeout(() => input.focus(), 20);
  };

  window.closeCommandPalette = function () {
    const modal = document.getElementById('cmdPaletteModal');
    if (!modal) return;
    isOpen = false;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) window.closeCommandPalette();
      else window.openCommandPalette();
    }
  });
})();
