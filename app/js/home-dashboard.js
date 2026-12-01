    function setHomeCategoryFilter(cat) {
      currentHomeCategoryFilter = cat;
      ['all', 'pinned', 'kinh-nghiem', 'sua-loi', 'hoc-hoi'].forEach(c => {
        const btn = document.getElementById('home-filter-' + c);
        if (btn) {
          if (c === cat) {
            btn.className = "px-2.5 py-0.5 rounded bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs";
          } else {
            btn.className = "px-2.5 py-0.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white";
          }
        }
      });
      renderHomeDashboard();
    }

    // Render Home Dashboard stats, topics, tags & recent articles
    function renderHomeDashboard() {
      const articles = (window.ARTICLES_DATABASE || []);
      const pinnedList = getPinnedArticles();
      
      // 1. Counts
      const knArticles = articles.filter(a => a.category === 'kinh-nghiem');
      const slArticles = articles.filter(a => a.category === 'sua-loi');
      const hhArticles = articles.filter(a => a.category === 'hoc-hoi');

      const elTotal = document.getElementById('homeTotalArticlesCount');
      const elKn = document.getElementById('homeCountKinhNghiem');
      const elSl = document.getElementById('homeCountSuaLoi');
      const elHh = document.getElementById('homeCountHocHoi');

      if (elTotal) elTotal.innerText = `${articles.length} tài liệu`;
      if (elKn) elKn.innerText = `${knArticles.length} bài`;
      if (elSl) elSl.innerText = `${slArticles.length} bài`;
      if (elHh) elHh.innerText = `${hhArticles.length} bài`;

      // 2. Recent Articles List (Applying home category filter)
      const recentListContainer = document.getElementById('homeRecentArticlesList');
      if (recentListContainer) {
        let displayArticles = articles;
        if (currentHomeCategoryFilter === 'pinned') {
          displayArticles = articles.filter(a => pinnedList.includes(a.id));
        } else if (currentHomeCategoryFilter !== 'all') {
          displayArticles = articles.filter(a => a.category === currentHomeCategoryFilter);
        }

        if (displayArticles.length === 0) {
          recentListContainer.innerHTML = '<div class="py-8 text-center text-xs text-slate-400">Không có bài viết nào trong mục này.</div>';
        } else {
          recentListContainer.innerHTML = displayArticles.map(item => {
            const isPinned = pinnedList.includes(item.id);
            const catBadgeClass = item.category === 'kinh-nghiem'
              ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
              : (item.category === 'sua-loi' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20');
            const catName = item.category === 'kinh-nghiem' ? 'Kinh nghiệm' : (item.category === 'sua-loi' ? 'Sửa lỗi' : 'Học hỏi');
            
            return `
              <div onclick="openArticleFromHome('${item.id}')" class="py-3 px-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer flex items-center justify-between gap-3 group">
                <div class="flex items-center gap-3 min-w-0">
                  <button onclick="togglePinArticle('${item.id}', event)" title="${isPinned ? 'Bỏ ghim' : 'Ghim bài'}" class="p-1 rounded text-xs transition-colors shrink-0 ${isPinned ? 'text-amber-400 hover:text-slate-400' : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'}">
                    <i class="${isPinned ? 'fa-solid fa-star' : 'fa-regular fa-star'}"></i>
                  </button>
                  <span class="font-mono text-xs font-bold px-2 py-0.5 rounded border shrink-0 ${catBadgeClass}">
                    ${item.id}
                  </span>
                  <div class="min-w-0">
                    <h4 class="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate transition-colors flex items-center gap-1.5">
                      <span>${item.title}</span>
                      ${isPinned ? '<span class="text-[9px] font-mono px-1 py-0.2 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-normal">Ghim</span>' : ''}
                    </h4>
                    <div class="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400 font-mono">
                      <span>${catName}</span>
                      ${item.topic ? `<span>•</span><span class="text-slate-500 dark:text-slate-400 font-sans">${item.topic}</span>` : ''}
                      ${item.date ? `<span>•</span><span>${item.date}</span>` : ''}
                    </div>
                  </div>
                </div>
                <div class="shrink-0 flex items-center gap-2">
                  <span class="text-xs text-slate-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors hidden sm:inline">Đọc</span>
                  <i class="fa-solid fa-chevron-right text-[10px] text-slate-300 group-hover:text-blue-500 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all"></i>
                </div>
              </div>
            `;
          }).join('');
        }
      }

      // 3. Topics Summary
      const topicsContainer = document.getElementById('homeTopicsList');
      if (topicsContainer) {
        const topicCounts = {};
        articles.forEach(a => {
          if (a.topic) topicCounts[a.topic] = (topicCounts[a.topic] || 0) + 1;
        });

        const sortedTopics = Object.keys(topicCounts).sort((a, b) => topicCounts[b] - topicCounts[a]);
        if (sortedTopics.length === 0) {
          topicsContainer.innerHTML = '<p class="text-xs text-slate-400 italic">Chưa có chủ đề.</p>';
        } else {
          topicsContainer.innerHTML = sortedTopics.map(top => {
            return `
              <div onclick="goToTopic('${top}')" class="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group text-xs">
                <span class="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 font-medium flex items-center gap-2">
                  <i class="fa-solid fa-folder text-slate-400 group-hover:text-blue-500"></i>
                  ${top}
                </span>
                <span class="font-mono text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  ${topicCounts[top]} bài
                </span>
              </div>
            `;
          }).join('');
        }
      }

      // 4. Hot Tags List
      const tagsContainer = document.getElementById('homeTagsList');
      if (tagsContainer) {
        const tagSet = new Set();
        articles.forEach(a => {
          if (Array.isArray(a.tags)) a.tags.forEach(t => tagSet.add(t));
        });
        const tags = Array.from(tagSet).slice(0, 15);
        if (tags.length === 0) {
          tagsContainer.innerHTML = '<span class="text-xs text-slate-400 italic">Chưa có thẻ.</span>';
        } else {
          tagsContainer.innerHTML = tags.map(t => `
            <button onclick="goToTag('${t}')" class="px-2 py-1 rounded-md text-[11px] font-mono bg-slate-100 hover:bg-blue-50 dark:bg-slate-800/80 dark:hover:bg-blue-950/40 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/60 dark:border-slate-700/60 transition-colors">
              #${t}
            </button>
          `).join('');
        }
      }

      // 5. Spaced Repetition Widget
      let srWidget = document.getElementById('homeSpacedRepetitionWidget');
      if (!srWidget && tagsContainer?.parentElement?.parentElement) {
        srWidget = document.createElement('div');
        srWidget.id = 'homeSpacedRepetitionWidget';
        srWidget.className = 'mt-4';
        tagsContainer.parentElement.parentElement.appendChild(srWidget);
      }
      if (srWidget && typeof renderSpacedRepetitionWidget === 'function') {
        renderSpacedRepetitionWidget(srWidget);
      }
    }

    // Direct navigations from Home
    function openArticleFromHome(id) {
      switchView('handbook');
      selectArticle(id);
    }

    function goToCategory(cat) {
      switchView('handbook');
      setFilter(cat);
    }

    function goToTopic(topicName) {
      switchView('handbook');
      setFilter('all');
      setTopicFilter(topicName);
    }

    function goToTag(tagName) {
      switchView('handbook');
      filterByTag(tagName);
    }

    function executeHomeSearch() {
      const input = document.getElementById('homeSearchInput');
      const val = input ? input.value.trim() : '';
      if (!val) {
        switchView('handbook');
        return;
      }
      switchView('handbook');
      const handbookSearch = document.getElementById('searchInput');
      if (handbookSearch) {
        handbookSearch.value = val;
        renderList();
        handbookSearch.focus();
      }
    }

