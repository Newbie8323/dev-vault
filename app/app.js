    let currentFilter = 'all';
    let currentTopicFilter = 'all';
    let currentHomeCategoryFilter = 'all';
    let selectedId = null;
    let isSidebarOpen = true;
    let isTOCOpen = false;
    let isAiDrawerOpen = false;
    let currentView = 'home';

    // Video State
    let currentVideoData = null;
    let currentAiSummary = '';

    // Switch between Home, Handbook and YouTube View
    function syncUrlState(viewName, articleId) {
      try {
        const url = new URL(window.location.href);
        if (viewName === 'handbook' && articleId) {
          url.searchParams.set('id', articleId);
          url.searchParams.delete('view');
        } else if (viewName === 'youtube') {
          url.searchParams.set('view', 'youtube');
          url.searchParams.delete('id');
        } else if (viewName === 'handbook') {
          url.searchParams.set('view', 'handbook');
          url.searchParams.delete('id');
        } else {
          url.searchParams.delete('id');
          url.searchParams.delete('view');
        }
        window.history.replaceState(null, '', url.toString());
      } catch (e) {}
    }

    function switchView(viewName) {
      currentView = viewName;
      if (viewName === 'home') {
        document.documentElement.classList.remove('route-non-home');
      }
      syncUrlState(viewName, viewName === 'handbook' ? selectedId : null);
      const homeView = document.getElementById('view-home');
      const handbookView = document.getElementById('view-handbook');
      const youtubeView = document.getElementById('view-youtube');
      
      const navHome = document.getElementById('nav-home');
      const navHandbook = document.getElementById('nav-handbook');
      const navPersonal = document.getElementById('nav-personal');
      const navYoutube = document.getElementById('nav-youtube');
      
      const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
      const tocBtn = document.getElementById('tocBtn');
      const quickSearchHint = document.getElementById('quickSearchHint');

      const activeClass = "px-3 py-1 rounded-md transition-all bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs flex items-center gap-1.5";
      const inactiveClass = "px-3 py-1 rounded-md transition-all text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white flex items-center gap-1.5";

      if (viewName === 'home') {
        if (homeView) homeView.classList.remove('hidden');
        if (handbookView) handbookView.classList.add('hidden');
        if (youtubeView) youtubeView.classList.add('hidden');

        if (sidebarToggleBtn) sidebarToggleBtn.classList.add('hidden');
        if (tocBtn) tocBtn.classList.add('hidden');
        if (quickSearchHint) quickSearchHint.classList.remove('hidden');

        if (navHome) navHome.className = activeClass;
        if (navHandbook) navHandbook.className = inactiveClass;
        if (navPersonal) navPersonal.className = inactiveClass;
        if (navYoutube) navYoutube.className = inactiveClass;

        renderHomeDashboard();
      } else if (viewName === 'handbook' || viewName === 'personal') {
        if (homeView) homeView.classList.add('hidden');
        if (handbookView) handbookView.classList.remove('hidden');
        if (youtubeView) youtubeView.classList.add('hidden');

        if (sidebarToggleBtn) sidebarToggleBtn.classList.remove('hidden');
        if (tocBtn) tocBtn.classList.remove('hidden');
        if (quickSearchHint) quickSearchHint.classList.remove('hidden');

        if (navHome) navHome.className = inactiveClass;
        if (navHandbook) navHandbook.className = viewName === 'handbook' ? activeClass : inactiveClass;
        if (navPersonal) navPersonal.className = viewName === 'personal' ? activeClass : inactiveClass;
        if (navYoutube) navYoutube.className = inactiveClass;

        const filterPills = document.getElementById('handbookFilterPills');
        if (filterPills) {
          if (viewName === 'personal') filterPills.classList.add('hidden');
          else filterPills.classList.remove('hidden');
        }

        currentFilter = viewName === 'personal' ? 'ca-nhan' : 'all';
        currentTopicFilter = 'all';
        if (typeof updateTopicDropdown === 'function') updateTopicDropdown();
        if (typeof renderList === 'function') renderList();
      } else {
        if (homeView) homeView.classList.add('hidden');
        if (handbookView) handbookView.classList.add('hidden');
        if (youtubeView) youtubeView.classList.remove('hidden');

        if (sidebarToggleBtn) sidebarToggleBtn.classList.add('hidden');
        if (tocBtn) tocBtn.classList.add('hidden');
        if (quickSearchHint) quickSearchHint.classList.add('hidden');

        if (navHome) navHome.className = inactiveClass;
        if (navHandbook) navHandbook.className = inactiveClass;
        if (navPersonal) navPersonal.className = inactiveClass;
        if (navYoutube) navYoutube.className = activeClass;

        renderVideoPlaylists();
      }
    }

    // Helper Pinned Articles in localStorage
    function getPinnedArticles() {
      try {
        return JSON.parse(localStorage.getItem('pinned_articles') || '[]');
      } catch (e) {
        return [];
      }
    }

    function togglePinArticle(id, event) {
      if (event) event.stopPropagation();
      let pins = getPinnedArticles();
      if (pins.includes(id)) {
        pins = pins.filter(x => x !== id);
      } else {
        pins.push(id);
      }
      localStorage.setItem('pinned_articles', JSON.stringify(pins));
      
      // Update UI
      if (currentView === 'home') renderHomeDashboard();
      if (currentView === 'handbook') {
        renderList();
        updatePinButtonState();
      }
    }

    function togglePinCurrentArticle() {
      if (!selectedId) return;
      togglePinArticle(selectedId);
    }

    function updatePinButtonState() {
      const pinBtn = document.getElementById('pinArticleBtn');
      const pinIcon = document.getElementById('pinArticleIcon');
      const pinText = document.getElementById('pinArticleText');
      if (!pinBtn || !selectedId) return;

      const pins = getPinnedArticles();
      const isPinned = pins.includes(selectedId);

      if (isPinned) {
        pinIcon.className = "fa-solid fa-star text-amber-400";
        pinText.innerText = "Đã ghim";
        pinBtn.className = "px-2 py-0.5 rounded text-[11px] font-sans font-medium bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-300 dark:border-amber-700/60 flex items-center gap-1 transition-all";
      } else {
        pinIcon.className = "fa-regular fa-star";
        pinText.innerText = "Ghim";
        pinBtn.className = "px-2 py-0.5 rounded text-[11px] font-sans font-medium bg-slate-100 hover:bg-amber-50 dark:bg-slate-800 dark:hover:bg-amber-950/40 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 border border-slate-200/80 dark:border-slate-700/60 flex items-center gap-1 transition-all";
      }
    }

    // Print current article
    function printCurrentArticle() {
      window.print();
    }

    // Copy raw markdown of current article
    function copyCurrentArticleMarkdown() {
      if (!selectedId) return;
      const articles = (window.ARTICLES_DATABASE || []);
      const item = articles.find(a => a.id === selectedId);
      if (!item) return;

      const raw = item.content || item.summary || '';
      navigator.clipboard.writeText(raw).then(() => {
        const textElem = document.getElementById('copyArticleMdText');
        const originalText = textElem.innerText;
        textElem.innerText = 'Đã chép!';
        setTimeout(() => {
          textElem.innerText = originalText;
        }, 1800);
      }).catch(err => {
        alert('Không thể sao chép: ' + err.message);
      });
    }

    // Zen / Focus Mode
    let isZenMode = false;
    function toggleZenMode() {
      isZenMode = !isZenMode;
      const sidebar = document.getElementById('handbookSidebar');
      const header = document.querySelector('header');
      const zenBtn = document.getElementById('zenModeBtn');
      const previewContainer = document.getElementById('previewContainer');

      if (isZenMode) {
        if (sidebar && !sidebar.classList.contains('hidden')) sidebar.classList.add('hidden');
        if (header) header.classList.add('hidden');
        if (zenBtn) zenBtn.innerHTML = '<i class="fa-solid fa-compress text-[10px]"></i><span class="hidden sm:inline">Thoát</span>';
      } else {
        if (isSidebarOpen && sidebar) sidebar.classList.remove('hidden');
        if (header) header.classList.remove('hidden');
        if (zenBtn) zenBtn.innerHTML = '<i class="fa-solid fa-expand text-[10px]"></i><span class="hidden sm:inline">Focus</span>';
      }
    }

    // Filter Category on Home Page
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

    // Toggle Sidebar
    function toggleSidebar() {
      const sidebar = document.getElementById('sidebar');
      isSidebarOpen = !isSidebarOpen;
      if (isSidebarOpen) {
        sidebar.classList.remove('-ml-[280px]');
      } else {
        sidebar.classList.add('-ml-[280px]');
      }
    }

    // Toggle TOC Drawer
    function toggleTOC() {
      const drawer = document.getElementById('tocDrawer');
      const overlay = document.getElementById('tocOverlay');
      isTOCOpen = !isTOCOpen;
      if (isTOCOpen) {
        if (isAiDrawerOpen) toggleAiAssistant();
        drawer.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
      } else {
        drawer.classList.add('translate-x-full');
        overlay.classList.add('hidden');
      }
    }

    // Toggle AI Assistant Drawer
    function toggleAiAssistant() {
      const drawer = document.getElementById('aiAssistantDrawer');
      const overlay = document.getElementById('tocOverlay');
      isAiDrawerOpen = !isAiDrawerOpen;
      if (isAiDrawerOpen) {
        if (isTOCOpen) toggleTOC();
        drawer.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        setTimeout(() => {
          const input = document.getElementById('handbookAiInput');
          if (input) input.focus();
        }, 150);
      } else {
        drawer.classList.add('translate-x-full');
        if (!isTOCOpen) overlay.classList.add('hidden');
      }
    }

    // Theme Management
    function applyColorSchemeMeta(isDark) {
      document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', isDark ? 'dark' : 'light');
    }

    function initTheme() {
      const isDark = localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.classList.toggle('dark', isDark);
      applyColorSchemeMeta(isDark);
      document.getElementById('themeIcon').className = isDark
        ? 'fa-regular fa-sun text-xs text-amber-400'
        : 'fa-regular fa-moon text-xs text-slate-500';
    }

    function toggleTheme() {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      applyColorSchemeMeta(isDark);
      document.getElementById('themeIcon').className = isDark 
        ? 'fa-regular fa-sun text-xs text-amber-400' 
        : 'fa-regular fa-moon text-xs text-slate-500';
    }

    // Call Gemini AI an toàn thông qua Backend Proxy (Zero Secret Leakage)
    async function callGeminiApiProxy(contents, model = 'gemini-3.5-flash-lite') {
      const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/api/ai/chat' : '/api/ai/chat';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents, model })
      });
      const resData = await res.json();
      if (!res.ok || resData.error) {
        throw new Error(resData.error?.message || resData.error || 'Lỗi gọi API AI qua máy chủ');
      }
      const text = resData.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Không nhận được câu trả lời từ AI.');
      return text;
    }

    // Set Filter Category
    function setFilter(cat) {
      currentFilter = cat;
      ['all', 'kinh-nghiem', 'sua-loi', 'hoc-hoi'].forEach(c => {
        const btn = document.getElementById('tab-' + c);
        if (c === cat) {
          btn.className = "flex-1 py-1 text-[11px] font-medium rounded text-center transition-all bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs border border-slate-200/80 dark:border-slate-700/60";
        } else {
          btn.className = "flex-1 py-1 text-[11px] font-medium rounded text-center transition-all text-slate-500 hover:text-slate-900 dark:hover:text-white";
        }
      });
      updateTopicDropdown();
      renderList();
    }

    // Set Topic Filter
    function setTopicFilter(topicVal) {
      currentTopicFilter = topicVal;
      renderList();
    }

    // Cập nhật danh sách chủ đề theo category đang chọn
    function updateTopicDropdown() {
      const selectElem = document.getElementById('topicFilterSelect');
      if (!selectElem) return;

      const articles = (window.ARTICLES_DATABASE || []).filter(item => {
        if (currentView === 'handbook' && item.category === 'ca-nhan') return false;
        return currentFilter === 'all' || item.category === currentFilter;
      });

      const topics = Array.from(new Set(articles.map(a => a.topic).filter(Boolean))).sort();
      
      let html = '<option value="all">Tất cả chủ đề (' + articles.length + ')</option>';
      topics.forEach(t => {
        const count = articles.filter(a => a.topic === t).length;
        html += `<option value="${t}">${t} (${count})</option>`;
      });

      selectElem.innerHTML = html;
      if (topics.includes(currentTopicFilter)) {
        selectElem.value = currentTopicFilter;
      } else {
        currentTopicFilter = 'all';
        selectElem.value = 'all';
      }
    }

    // Clear Search
    function clearSearch() {
      const input = document.getElementById('searchInput');
      input.value = '';
      document.getElementById('clearBtn').classList.add('hidden');
      renderList();
      input.focus();
    }

    // Render Compact Article List
    function renderList() {
      const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
      const clearBtn = document.getElementById('clearBtn');
      if (clearBtn) {
        if (query) clearBtn.classList.remove('hidden');
        else clearBtn.classList.add('hidden');
      }

      const listContainer = document.getElementById('articleList');
      const cleanQuery = query.replace(/^#/, '');
      const articles = (window.ARTICLES_DATABASE || []).filter(item => {
        if (currentView === 'handbook' && item.category === 'ca-nhan') return false;
        const matchCat = currentFilter === 'all' || item.category === currentFilter;
        const matchTopic = currentTopicFilter === 'all' || item.topic === currentTopicFilter;
        const matchTags = Array.isArray(item.tags) && item.tags.some(t => t.toLowerCase().includes(cleanQuery));
        const rawContent = (item.content || '').toLowerCase();
        const matchQuery = !query || 
          (item.id && item.id.toLowerCase().includes(query)) ||
          (item.title && item.title.toLowerCase().includes(query)) ||
          (item.topic && item.topic.toLowerCase().includes(query)) ||
          (item.summary && item.summary.toLowerCase().includes(query)) ||
          rawContent.includes(query) ||
          matchTags;
        return matchCat && matchTopic && matchQuery;
      });

      if (articles.length === 0) {
        listContainer.innerHTML = `
          <div class="py-12 text-center text-xs text-slate-400">
            Không tìm thấy tài liệu phù hợp.
          </div>
        `;
        return;
      }

      // Gom nhóm bài viết theo Chủ đề (Topic)
      const groups = Object.groupBy(articles, item => item.topic || 'Chung');

      const topicKeys = Object.keys(groups).sort();

      listContainer.innerHTML = topicKeys.map(topic => {
        const items = groups[topic];
        const topicIcon = topic.toLowerCase().includes('google') ? 'fa-brands fa-google text-blue-500' :
                          topic.toLowerCase().includes('ai') ? 'fa-solid fa-robot text-purple-500' :
                          topic.toLowerCase().includes('video') ? 'fa-solid fa-video text-rose-500' :
                          topic.toLowerCase().includes('kỹ thuật') ? 'fa-solid fa-code text-emerald-500' :
                          'fa-solid fa-folder text-amber-500';

        const itemsHtml = items.map(item => {
          const isSelected = item.id === selectedId;
          const catLabel = item.category === 'kinh-nghiem' ? 'Kinh nghiệm' : (item.category === 'sua-loi' ? 'Sửa lỗi' : 'Học hỏi');
          const catBadgeClass = item.category === 'kinh-nghiem'
            ? 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20'
            : (item.category === 'sua-loi' ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20' : 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20');
          
          return `
            <button 
              onclick="selectArticle('${item.id}')"
              class="w-full text-left px-2.5 py-1.5 rounded-lg flex flex-col gap-0.5 transition-all ${
                isSelected 
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100 font-medium shadow-xs' 
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
              }"
            >
              <div class="flex items-start gap-1.5 min-w-0">
                <span class="text-[10px] font-mono shrink-0 font-bold ${catBadgeClass} px-1.5 py-0.2 rounded border mt-0.5">${item.id}</span>
                <span class="text-xs break-words flex-1 leading-snug font-medium">${item.title}</span>
              </div>
              <div class="flex items-center gap-2 pl-0.5 text-[10px] text-slate-400 dark:text-slate-500">
                <span class="text-[9px] uppercase tracking-wider font-semibold opacity-75">${catLabel}</span>
              </div>
            </button>
          `;
        }).join('');

        return `
          <div class="mb-3">
            <div class="flex items-center justify-between px-2 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-800/40 rounded-md mb-1 border border-slate-100 dark:border-slate-800/60">
              <span class="flex items-center gap-1.5">
                <i class="${topicIcon} text-[11px]"></i>
                <span>${topic}</span>
              </span>
              <span class="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-200/60 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400">${items.length}</span>
            </div>
            <div class="space-y-0.5 pl-1">
              ${itemsHtml}
            </div>
          </div>
        `;
      }).join('');
    }

    // Generate Outline Table of Contents
    function generateTOC(contentElem) {
      const headings = contentElem.querySelectorAll('h2, h3');
      const tocNav = document.getElementById('tocNav');
      if (headings.length === 0) {
        tocNav.innerHTML = '<p class="text-slate-400 italic">Bài viết không có các mục con.</p>';
        return;
      }

      let tocHtml = '';
      headings.forEach((h, index) => {
        const id = 'heading-' + index;
        h.id = id;
        const isH3 = h.tagName.toLowerCase() === 'h3';
        tocHtml += `
          <a href="#${id}" onclick="toggleTOC()" class="block py-1 text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors ${isH3 ? 'pl-4 text-[11px]' : 'font-medium text-xs'}">
            ${h.innerText}
          </a>
        `;
      });
      tocNav.innerHTML = tocHtml;
    }

    // Add Copy Code Buttons
    function addCopyButtons(contentElem) {
      contentElem.querySelectorAll('pre').forEach(pre => {
        if (pre.querySelector('.copy-btn')) return;
        const btn = document.createElement('button');
        btn.className = 'copy-btn absolute top-2 right-2 px-2 py-0.5 text-[11px] font-mono rounded bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700 transition-all opacity-0 group-hover:opacity-100';
        btn.innerHTML = '<i class="fa-regular fa-copy mr-1"></i>Copy';
        pre.classList.add('group');
        btn.onclick = () => {
          const code = pre.querySelector('code') || pre;
          navigator.clipboard.writeText(code.innerText.trim()).then(() => {
            btn.innerHTML = '<i class="fa-solid fa-check mr-1 text-emerald-400"></i>Copied';
            setTimeout(() => {
              btn.innerHTML = '<i class="fa-regular fa-copy mr-1"></i>Copy';
            }, 2000);
          });
        };
        pre.appendChild(btn);
      });
    }

    // Setup Interactive Checklists with LocalStorage Persistence & Progress Bar
    function setupInteractiveChecklists(contentElem, articleId) {
      const resetBtn = document.getElementById('resetChecklistBtn');
      const progressBanner = document.getElementById('checklistProgressBanner');
      const progressText = document.getElementById('checklistProgressText');
      const progressBar = document.getElementById('checklistProgressBar');

      const storageKey = `checklist_${articleId}`;
      let savedState = {};
      try {
        savedState = JSON.parse(localStorage.getItem(storageKey) || '{}');
      } catch (e) {
        savedState = {};
      }

      let checklistCount = 0;
      const listItems = contentElem.querySelectorAll('li');
      const checklistCheckboxes = [];

      function updateProgressUI() {
        if (!progressBanner || checklistCount === 0) {
          if (progressBanner) progressBanner.classList.add('hidden');
          return;
        }
        let completedCount = 0;
        checklistCheckboxes.forEach(cb => {
          if (cb.checked) completedCount++;
        });

        const percent = Math.round((completedCount / checklistCount) * 100);
        progressText.innerText = `${completedCount}/${checklistCount} việc (${percent}%)`;
        progressBar.style.width = `${percent}%`;
        
        if (percent === 100) {
          progressBar.className = "bg-emerald-500 h-full rounded-full transition-all duration-300";
        } else {
          progressBar.className = "bg-blue-600 h-full rounded-full transition-all duration-300";
        }
        progressBanner.classList.remove('hidden');
        progressBanner.classList.add('flex');
      }

      listItems.forEach((li, idx) => {
        let rawHtml = li.innerHTML.trim();
        // Kiểm tra xem item có checkbox HTML của marked (vd: <input type="checkbox"...>) hoặc text [ ] / [x] không
        const hasInputCheckbox = li.querySelector('input[type="checkbox"]');
        const isUncheckedText = rawHtml.startsWith('[ ] ') || rawHtml.startsWith('&#91; &#93; ');
        const isCheckedText = rawHtml.startsWith('[x] ') || rawHtml.startsWith('[X] ') || rawHtml.startsWith('&#91;x&#93; ');

        if (hasInputCheckbox || isUncheckedText || isCheckedText) {
          checklistCount++;
          let isInitialChecked = false;
          let cleanHtml = rawHtml;

          if (hasInputCheckbox) {
            isInitialChecked = hasInputCheckbox.checked;
            // Xóa input checkbox cũ do marked sinh ra để thay thế bằng UI tương tác chuẩn
            cleanHtml = rawHtml.replace(/<input[^>]*type=["']checkbox["'][^>]*>/i, '').trim();
          } else {
            isInitialChecked = isCheckedText;
            cleanHtml = rawHtml.replace(/^(\[ \]|\[x\]|\[X\]|&#91; &#93;|&#91;x&#93;)\s*/, '').trim();
          }

          const itemKey = `item_${idx}`;
          const currentChecked = (itemKey in savedState) ? savedState[itemKey] : isInitialChecked;

          li.className = 'checklist-item list-none';
          li.innerHTML = `
            <input type="checkbox" class="checklist-checkbox" ${currentChecked ? 'checked' : ''} data-key="${itemKey}" />
            <span class="checklist-text ${currentChecked ? 'checked' : ''}">${cleanHtml}</span>
          `;

          const checkbox = li.querySelector('.checklist-checkbox');
          const spanText = li.querySelector('.checklist-text');
          checklistCheckboxes.push(checkbox);

          const updateCheck = (checked) => {
            checkbox.checked = checked;
            if (checked) spanText.classList.add('checked');
            else spanText.classList.remove('checked');

            savedState[itemKey] = checked;
            try {
              localStorage.setItem(storageKey, JSON.stringify(savedState));
            } catch (e) {}

            updateProgressUI();
          };

          checkbox.onchange = (e) => {
            e.stopPropagation();
            updateCheck(checkbox.checked);
          };

          li.onclick = (e) => {
            if (e.target !== checkbox && !e.target.closest('a') && !e.target.closest('button')) {
              updateCheck(!checkbox.checked);
            }
          };
        }
      });

      if (checklistCount > 0) {
        if (resetBtn) {
          resetBtn.classList.remove('hidden');
          resetBtn.classList.add('flex');
        }
        updateProgressUI();
      } else {
        if (resetBtn) {
          resetBtn.classList.add('hidden');
          resetBtn.classList.remove('flex');
        }
        if (progressBanner) {
          progressBanner.classList.add('hidden');
          progressBanner.classList.remove('flex');
        }
      }
    }

    // Reset Checklist for current article
    function resetArticleChecklist() {
      if (!selectedId) return;
      if (!confirm('Bạn có chắc muốn đặt lại toàn bộ checklist về trạng thái ban đầu?')) return;
      const storageKey = `checklist_${selectedId}`;
      localStorage.removeItem(storageKey);
      selectArticle(selectedId);
    }

    // Setup Clickable Tags inside article content
    function setupClickableTags(contentElem) {
      // Tìm các thẻ <strong> hoặc code chứa từ khóa tag hoặc text "#tag"
      const walker = document.createTreeWalker(contentElem, NodeFilter.SHOW_TEXT, null, false);
      const nodesToReplace = [];
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement && !['PRE', 'CODE', 'A', 'BUTTON'].includes(node.parentElement.tagName)) {
          if (node.nodeValue && /#([a-zA-Z0-9_-]+)/.test(node.nodeValue)) {
            nodesToReplace.push(node);
          }
        }
      }

      nodesToReplace.forEach(textNode => {
        const span = document.createElement('span');
        span.innerHTML = textNode.nodeValue.replace(/#([a-zA-Z0-9_-]+)/g, (match, tag) => {
          return `<span class="clickable-tag" onclick="filterByTag('${tag}')" title="Lọc theo tag #${tag}">#${tag}</span>`;
        });
        textNode.replaceWith(span);
      });
    }

    // Filter article by tag
    function filterByTag(tagName) {
      const input = document.getElementById('searchInput');
      if (input) {
        input.value = `#${tagName}`;
        renderList();
        input.focus();
      }
    }

    // Select & Render Article
    function selectArticle(id) {
      selectedId = id;
      renderList();
      const articles = (window.ARTICLES_DATABASE || []);
      const item = articles.find(a => a.id === id);
      if (!item) return;
      syncUrlState('handbook', id);

      const header = document.getElementById('previewHeader');
      const idElem = document.getElementById('previewId');
      const categoryElem = document.getElementById('previewCategory');
      const topicBadgeElem = document.getElementById('previewTopicBadge');
      const dateElem = document.getElementById('previewDate');
      const dateSep = document.getElementById('previewDateSeparator');
      const tagsContainer = document.getElementById('previewTagsContainer');
      const pathElem = document.getElementById('previewFilePath');
      const contentElem = document.getElementById('previewContent');

      header.classList.remove('hidden');
      idElem.innerText = item.id;
      categoryElem.innerText = item.category === 'kinh-nghiem' ? 'Kinh nghiệm' : (item.category === 'sua-loi' ? 'Sửa lỗi' : 'Học hỏi');
      
      if (item.topic) {
        topicBadgeElem.innerText = item.topic;
        topicBadgeElem.classList.remove('hidden');
      } else {
        topicBadgeElem.classList.add('hidden');
      }

      const rawForCount = (item.content || item.summary || '').trim();
      const wordCount = rawForCount ? rawForCount.split(/\s+/).length : 0;
      const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

      if (item.date) {
        dateElem.innerText = `${item.date} · ~${readMinutes} phút đọc`;
        dateElem.classList.remove('hidden');
        dateSep.classList.remove('hidden');
      } else {
        dateElem.innerText = `~${readMinutes} phút đọc`;
        dateElem.classList.remove('hidden');
        dateSep.classList.remove('hidden');
      }

      // Render Multiple Tags
      if (tagsContainer) {
        if (Array.isArray(item.tags) && item.tags.length > 0) {
          tagsContainer.innerHTML = item.tags.map(t => 
            `<button onclick="filterByTag('${t}')" title="Lọc bài có tag #${t}" class="inline-flex items-center whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-100 hover:bg-blue-100 dark:bg-slate-800 dark:hover:bg-blue-900/40 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300 transition-colors">#${t}</button>`
          ).join('');
          tagsContainer.classList.remove('hidden');
        } else {
          tagsContainer.replaceChildren();
          tagsContainer.classList.add('hidden');
        }
      }

      pathElem.innerText = item.path || '';

      // Render Markdown an toàn (lọc script/iframe/on* XSS)
      function renderSafeMarkdown(mdText) {
        const template = document.createElement('template');
        template.innerHTML = marked.parse(mdText || '');
        template.content.querySelectorAll('script, iframe, object, embed').forEach(el => el.remove());
        template.content.querySelectorAll('*').forEach(el => {
          for (const attr of Array.from(el.attributes)) {
            const name = attr.name.toLowerCase();
            const val = (attr.value || '').trim().toLowerCase();
            if (name.startsWith('on') || ((name === 'href' || name === 'src') && val.startsWith('javascript:'))) {
              el.removeAttribute(attr.name);
            }
          }
        });
        return template.innerHTML;
      }

      let rawText = item.content || item.summary || '';
      if (typeof rawText === 'string') {
        rawText = rawText.replace(/\\n/g, '\n');
      }
      contentElem.innerHTML = renderSafeMarkdown(rawText);

      // Bọc table bằng table-wrapper để cuộn ngang và giữ nguyên bố cục cột
      contentElem.querySelectorAll('table').forEach(tbl => {
        if (!tbl.parentElement.classList.contains('table-wrapper')) {
          const wrapper = document.createElement('div');
          wrapper.className = 'table-wrapper';
          tbl.parentNode.insertBefore(wrapper, tbl);
          wrapper.appendChild(tbl);
        }
      });

      // Interactive Checklists
      setupInteractiveChecklists(contentElem, item.id);

      // Clickable Tags
      setupClickableTags(contentElem);

      // Generate TOC
      generateTOC(contentElem);

      // Copy buttons
      addCopyButtons(contentElem);

      // KaTeX Math
      if (window.renderMathInElement) {
        try {
          renderMathInElement(contentElem, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false
          });
        } catch (e) {
          console.warn('KaTeX render error:', e);
        }
      }

      // Mermaid diagrams
      if (window.mermaid) {
        try {
          mermaid.run({ nodes: contentElem.querySelectorAll('.language-mermaid') });
        } catch (e) {
          console.warn('Mermaid render error:', e);
        }
      }

      // Scroll top
      document.getElementById('previewContainer').scrollTop = 0;

      // Update Pin Button State
      updatePinButtonState();

      // Đóng chế độ edit nếu đang mở bài cũ
      if (isEditingArticle) {
        toggleArticleEdit(false);
      }
    }

    // ==================== IN-PLACE ARTICLE EDITOR ====================
    let isEditingArticle = false;

    function toggleArticleEdit(forceState) {
      if (!selectedId) return;
      const articles = (window.ARTICLES_DATABASE || []);
      const item = articles.find(a => a.id === idArticleSelected());
      if (!item) return;

      isEditingArticle = typeof forceState === 'boolean' ? forceState : !isEditingArticle;
      
      const previewContainer = document.getElementById('previewContainer');
      const editorContainer = document.getElementById('editorContainer');
      const editBtn = document.getElementById('editArticleBtn');
      const filenameLabel = document.getElementById('editorFilenameLabel');
      const textarea = document.getElementById('rawArticleInput');

      if (isEditingArticle) {
        previewContainer.classList.add('hidden');
        editorContainer.classList.remove('hidden');
        editBtn.className = "px-2 py-0.5 rounded text-[11px] font-sans font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 border border-blue-300 dark:border-blue-700 flex items-center gap-1 transition-all";
        editBtn.innerHTML = '<i class="fa-solid fa-eye"></i><span>Xem trước</span>';
        
        filenameLabel.innerText = `Đang sửa: ${item.path || item.id}`;
        let raw = item.content || item.summary || '';
        if (typeof raw === 'string') raw = raw.replace(/\\n/g, '\n');
        textarea.value = raw;
        updateEditorPreview();
        textarea.focus();
      } else {
        editorContainer.classList.add('hidden');
        previewContainer.classList.remove('hidden');
        editBtn.className = "px-2 py-0.5 rounded text-[11px] font-sans font-medium bg-slate-100 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-950/40 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/80 dark:border-slate-700/60 flex items-center gap-1 transition-all";
        editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i><span>Chỉnh sửa</span>';
      }
    }

    function idArticleSelected() {
      return selectedId;
    }

    function updateEditorPreview() {
      const textarea = document.getElementById('rawArticleInput');
      const livePreview = document.getElementById('editorLivePreview');
      if (!textarea || !livePreview) return;
      livePreview.innerHTML = marked.parse(textarea.value || '');
      
      if (window.renderMathInElement) {
        try {
          renderMathInElement(livePreview, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false
          });
        } catch (e) {}
      }
    }

    async function saveCurrentArticleEdit() {
      if (!selectedId) return;
      const articles = (window.ARTICLES_DATABASE || []);
      const item = articles.find(a => a.id === selectedId);
      if (!item || !item.path) {
        alert('Không tìm thấy đường dẫn file bài viết để lưu.');
        return;
      }

      const textarea = document.getElementById('rawArticleInput');
      const saveBtn = document.getElementById('saveArticleBtn');
      const newContent = textarea.value;

      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xs"></i><span>Đang lưu...</span>';
      skipNextLiveReloadUntil = Date.now() + 3000;

      try {
        const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/api/update-article' : '/api/update-article';
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            relPath: item.path,
            content: newContent
          })
        });

        const resData = await res.json();
        if (resData.success) {
          // Cập nhật lại nội dung trong memory
          item.content = newContent;
          item.summary = newContent;
          
          alert(`✅ Đã lưu thành công bài viết [${item.id}]!\nHệ thống đã tự động đồng bộ.`);
          toggleArticleEdit(false);
          selectArticle(item.id);
        } else {
          alert('Lỗi lưu bài viết: ' + (resData.error || 'Không xác định'));
        }
      } catch (err) {
        alert('Lỗi máy chủ khi lưu bài viết: ' + err.message);
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fa-regular fa-floppy-disk text-xs"></i><span>Lưu thay đổi</span>';
      }
    }

    // ==================== VIDEO HUB & PLAYLIST SYSTEM ====================
    const DEFAULT_VIDEOS = [];

    let currentVideoCategoryFilter = 'all';

    function getSavedVideos() {
      try {
        const stored = localStorage.getItem('user_video_collection');
        if (stored) {
          const parsed = JSON.parse(stored);
          const sampleVideoIds = new Set(['fX4K_qL5g0Y', 'IODxDxX7oi4', 'kJQP7kiw5Fk']);
          const filtered = parsed.filter(v => !(v.id && v.id.startsWith('v-00') && sampleVideoIds.has(v.videoId)));
          if (filtered.length !== parsed.length) {
            localStorage.setItem('user_video_collection', JSON.stringify(filtered));
          }
          return filtered;
        }
        localStorage.setItem('user_video_collection', JSON.stringify(DEFAULT_VIDEOS));
        return DEFAULT_VIDEOS;
      } catch (e) {
        return DEFAULT_VIDEOS;
      }
    }

    function saveVideosToStorage(videos) {
      localStorage.setItem('user_video_collection', JSON.stringify(videos));
    }

    // Render danh mục động theo đúng các nhóm người dùng đã tạo
    function renderVideoCategoryTabs() {
      const container = document.getElementById('videoCategoryTabsContainer');
      if (!container) return;

      const videos = getSavedVideos();
      const categories = ['all'];
      videos.forEach(v => {
        const cat = v.category ? v.category.trim() : 'Chung';
        if (!categories.includes(cat)) categories.push(cat);
      });

      container.innerHTML = categories.map(cat => {
        const isSelected = currentVideoCategoryFilter === cat;
        const label = cat === 'all' ? 'Tất cả' : cat;
        const cls = isSelected 
          ? "px-2.5 py-1 rounded-md font-medium transition-all bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs shrink-0" 
          : "px-2.5 py-1 rounded-md font-medium transition-all text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white shrink-0";
        return `<button onclick="filterVideoCategory('${cat}')" class="${cls}">${label}</button>`;
      }).join('');
    }

    function renderVideoPlaylists() {
      renderVideoCategoryTabs();

      const container = document.getElementById('videoPlaylistItems');
      const counter = document.getElementById('videoTotalCount');
      if (!container) return;

      const videos = getSavedVideos();
      if (counter) counter.innerText = `${videos.length} video đã lưu`;

      let filtered = videos;
      if (currentVideoCategoryFilter !== 'all') {
        filtered = videos.filter(v => (v.category ? v.category.trim() : 'Chung') === currentVideoCategoryFilter);
      }

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="p-6 text-center text-slate-400">
            <i class="fa-solid fa-film text-2xl mb-2 opacity-50"></i>
            <p class="text-xs">Chưa có video nào trong danh mục này.</p>
            <button onclick="openAddVideoModal()" class="mt-2 text-blue-500 hover:underline text-[11px]">Bấm vào đây để thêm</button>
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map(v => {
        const isCurrent = currentVideoData && currentVideoData.videoId === v.videoId;
        const activeCls = isCurrent 
          ? "border-red-500/50 bg-red-50/50 dark:bg-red-950/30 ring-1 ring-red-500/30" 
          : "border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0E1526] hover:border-slate-300 dark:hover:border-slate-700";
        
        const catName = v.category ? v.category.trim() : 'Chung';

        return `
          <div onclick="selectPlayVideo('${v.videoId}')" class="p-2.5 rounded-xl border ${activeCls} cursor-pointer transition-all group relative">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 mb-1">
                  <span class="px-1.5 py-0.5 rounded text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-700">${catName}</span>
                  <span class="text-[10px] text-slate-400 font-mono truncate">${v.author || 'YouTube'}</span>
                </div>
                <h4 class="font-medium text-xs text-slate-900 dark:text-white line-clamp-2 group-hover:text-red-500 transition-colors">${v.title}</h4>
                ${v.notes ? `<p class="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1"><i class="fa-regular fa-note-sticky mr-1 text-amber-500"></i>${v.notes}</p>` : ''}
              </div>
              <button onclick="deleteVideoItem('${v.id}', event)" title="Xóa khỏi bộ sưu tập" class="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-all shrink-0">
                <i class="fa-regular fa-trash-can text-xs"></i>
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    function filterVideoCategory(cat) {
      currentVideoCategoryFilter = cat;
      renderVideoPlaylists();
    }

    function selectPlayVideo(videoId) {
      const input = document.getElementById('ytUrlInput');
      if (input) input.value = `https://www.youtube.com/watch?v=${videoId}`;
      loadYouTubeVideo();
    }

    function openAddVideoModal() {
      document.getElementById('modalVideoUrl').value = '';
      document.getElementById('modalVideoTitle').value = '';
      document.getElementById('modalVideoNotes').value = '';
      document.getElementById('modalVideoCategoryInput').value = '';
      document.getElementById('addVideoModal').classList.remove('hidden');
      document.getElementById('modalVideoUrl').focus();
    }

    function closeAddVideoModal() {
      document.getElementById('addVideoModal').classList.add('hidden');
    }

    function extractVideoIdSafe(urlOrId) {
      if (!urlOrId) return null;
      const str = urlOrId.trim();
      if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
      const match = str.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|live\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
      return match ? match[1] : null;
    }

    function submitAddVideo() {
      const urlInput = document.getElementById('modalVideoUrl').value.trim();
      const titleInput = document.getElementById('modalVideoTitle').value.trim();
      const categoryInput = document.getElementById('modalVideoCategoryInput').value.trim();
      const notes = document.getElementById('modalVideoNotes').value.trim();

      const vid = extractVideoIdSafe(urlInput);
      if (!vid) {
        alert('Vui lòng nhập link YouTube hợp lệ hoặc video ID (11 ký tự).');
        return;
      }

      const videos = getSavedVideos();
      if (videos.some(v => v.videoId === vid)) {
        alert('Video này đã có trong danh sách của bạn rồi!');
        return;
      }

      const newVideo = {
        id: 'v-' + Date.now(),
        videoId: vid,
        title: titleInput || `YouTube Video (${vid})`,
        author: 'YouTube',
        category: categoryInput || 'Chung',
        notes: notes || ''
      };

      videos.unshift(newVideo);
      saveVideosToStorage(videos);
      closeAddVideoModal();
      renderVideoPlaylists();

      selectPlayVideo(vid);
    }

    function deleteVideoItem(id, event) {
      if (event) event.stopPropagation();
      if (!confirm('Bạn có chắc muốn xóa video này khỏi danh sách riêng không?')) return;
      let videos = getSavedVideos();
      videos = videos.filter(v => v.id !== id);
      saveVideosToStorage(videos);
      renderVideoPlaylists();
    }

    function bookmarkCurrentLoadedVideo() {
      if (!currentVideoData || !currentVideoData.videoId) {
        alert('Chưa có video nào đang được nạp.');
        return;
      }

      const videos = getSavedVideos();
      const existing = videos.find(v => v.videoId === currentVideoData.videoId);
      if (existing) {
        alert('Video này đã nằm trong bộ sưu tập của bạn rồi.');
        return;
      }

      const customCat = prompt('Nhập tên chủ đề/nhóm cho video này (Ví dụ: Tập luyện, Kỹ thuật, Lập trình...):', 'Chung');
      if (customCat === null) return;

      const newVideo = {
        id: 'v-' + Date.now(),
        videoId: currentVideoData.videoId,
        title: currentVideoData.title,
        author: currentVideoData.author,
        category: customCat.trim() || 'Chung',
        notes: 'Được lưu nhanh từ trình phát video'
      };

      videos.unshift(newVideo);
      saveVideosToStorage(videos);
      renderVideoPlaylists();
      alert(`Đã lưu "${currentVideoData.title}" vào nhóm [${newVideo.category}] thành công!`);
    }

    // Lưu ghi chú nội bộ cho riêng video (không lưu vào cẩm nang bài viết)
    function saveVideoInternalNote() {
      if (!currentVideoData || !currentVideoData.videoId) {
        alert('Chưa có video nào được nạp.');
        return;
      }
      if (!currentAiSummary) {
        alert('Chưa có nội dung đúc kết từ AI.');
        return;
      }

      const videos = getSavedVideos();
      let target = videos.find(v => v.videoId === currentVideoData.videoId);
      
      if (!target) {
        // Nếu chưa lưu video này vào danh sách thì tự tạo mới vào danh sách luôn
        target = {
          id: 'v-' + Date.now(),
          videoId: currentVideoData.videoId,
          title: currentVideoData.title,
          author: currentVideoData.author,
          category: 'Chung',
          notes: currentAiSummary.slice(0, 300) + '...'
        };
        videos.unshift(target);
      } else {
        // Cập nhật ghi chú của video hiện tại
        target.notes = currentAiSummary.slice(0, 300) + '...';
      }

      // Lưu chi tiết full summary của video vào localStorage riêng theo videoId
      localStorage.setItem(`video_summary_${currentVideoData.videoId}`, currentAiSummary);
      saveVideosToStorage(videos);
      renderVideoPlaylists();
      alert(`✅ Đã lưu ghi chú thành công vào riêng video này!\n(Không ảnh hưởng đến mục lục Cẩm Nang KN/SL/HH).`);
    }

    function exportVideoData() {
      const videos = getSavedVideos();
      const json = JSON.stringify(videos, null, 2);
      navigator.clipboard.writeText(json).then(() => {
        alert('Đã sao chép dữ liệu JSON danh sách video vào Clipboard! Bạn có thể lưu lại để sao lưu.');
      });
    }

    let ytFetchController = null;

    // Load Video & Transcript
    async function loadYouTubeVideo() {
      const input = document.getElementById('ytUrlInput');
      const btn = document.getElementById('ytLoadBtn');
      const val = input.value.trim();
      if (!val) return;

      if (ytFetchController) {
        ytFetchController.abort();
      }
      ytFetchController = new AbortController();

      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Đang nạp...</span>';

      try {
        const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/api/youtube/transcript' : '/api/youtube/transcript';
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: val }),
          signal: ytFetchController.signal
        });
        const data = await res.json();

        if (data.error) {
          showToast('Không thể tải video: ' + data.error, 'error');
          return;
        }

        currentVideoData = data;
        currentAiHistory = [];

        // Render Embed Player
        const container = document.getElementById('ytPlayerContainer');
        const placeholder = document.getElementById('ytPlayerPlaceholder');
        container.innerHTML = `<iframe id="ytIframe" class="w-full h-full" src="https://www.youtube-nocookie.com/embed/${data.videoId}?enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
        placeholder.classList.add('hidden');
        container.classList.remove('hidden');

        // Meta Bar
        document.getElementById('ytMetaBar').classList.remove('hidden');
        document.getElementById('ytVideoTitle').innerText = data.title;
        document.getElementById('ytVideoAuthor').innerText = data.author;

        // Cập nhật lại playlist để highlight bài đang phát
        renderVideoPlaylists();

        // Render Transcript List
        const list = document.getElementById('ytTranscriptList');
        document.getElementById('transcriptCount').innerText = `(${data.items.length} đoạn)`;

        if (!data.items || data.items.length === 0) {
          list.innerHTML = `<div class="p-4 text-center text-amber-500 text-xs">Video này không có phụ đề công khai. Bạn vẫn có thể xem video và ghi chú trực tiếp ở cột bên phải.</div>`;
        } else {
          list.innerHTML = data.items.map((item, idx) => {
            const timeStr = formatSeconds(item.offset);
            return `
              <div onclick="seekTo(${item.offset})" class="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800/70 cursor-pointer flex items-baseline gap-2 group transition-colors">
                <span class="text-[10px] font-mono text-blue-500 shrink-0 font-medium group-hover:underline">${timeStr}</span>
                <span class="text-slate-700 dark:text-slate-300 text-xs leading-relaxed">${escapeHtml(item.text)}</span>
              </div>
            `;
          }).join('');
        }

      } catch (err) {
        if (err.name === 'AbortError') return;
        showToast('Lỗi kết nối máy chủ: ' + err.message, 'error');
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-play"></i><span>Phát video</span>';
      }
    }

    function escapeHtml(str) {
      if (str == null) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function showToast(message, type = 'info') {
      let container = document.getElementById('toastContainer');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm pointer-events-none';
        document.body.appendChild(container);
      }
      const colors = {
        success: 'bg-emerald-600 text-white border-emerald-500',
        error: 'bg-rose-600 text-white border-rose-500',
        warning: 'bg-amber-600 text-white border-amber-500',
        info: 'bg-slate-800 text-white border-slate-700'
      };
      const toast = document.createElement('div');
      toast.className = `px-3.5 py-2.5 rounded-lg shadow-lg border text-xs font-medium pointer-events-auto transition-all duration-200 ${colors[type] || colors.info}`;
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 200);
      }, 3200);
    }

    function filterTranscript() {
      const q = (document.getElementById('ytTranscriptSearch')?.value || '').trim().toLowerCase();
      const list = document.getElementById('ytTranscriptList');
      if (!list) return;
      const rows = list.querySelectorAll('[onclick^="seekTo("]');
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.classList.toggle('hidden', q !== '' && !text.includes(q));
      });
    }

    function formatSeconds(sec) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    function seekTo(sec) {
      const iframe = document.getElementById('ytIframe');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(JSON.stringify({
          event: 'command',
          func: 'seekTo',
          args: [sec, true]
        }), '*');
      }
    }

    function copyTranscript() {
      if (!currentVideoData || !currentVideoData.items) return;
      const fullText = currentVideoData.items.map(t => `[${formatSeconds(t.offset)}] ${t.text}`).join('\n');
      navigator.clipboard.writeText(fullText).then(() => {
        showToast('Đã sao chép toàn bộ lời thoại vào Clipboard!', 'success');
      });
    }

    async function translateTranscriptToVietnamese() {
      if (!currentVideoData || !currentVideoData.items || currentVideoData.items.length === 0) {
        showToast('Chưa có phụ đề để dịch. Hãy tải video trước.', 'error');
        return;
      }
      const btn = document.getElementById('ytTranslateBtn');
      const listElem = document.getElementById('ytTranscriptList');
      const originalHtml = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Đang dịch...</span>';
      }
      try {
        const translated = await callGemini(
          'Hãy dịch toàn bộ phụ đề video trên sang tiếng Việt tự nhiên, dễ hiểu. Giữ nguyên mốc thời gian [mm:ss] ở đầu mỗi dòng, không thêm lời mở đầu hay kết luận.'
        );
        if (listElem && translated) {
          const safeLines = translated
            .split('\n')
            .filter(line => line.trim())
            .map(line => `<div class="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200 leading-relaxed">${line.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`)
            .join('');
          listElem.innerHTML = safeLines || `<div class="p-2 text-slate-500">${translated}</div>`;
          showToast('Đã dịch phụ đề sang Tiếng Việt!', 'success');
        }
      } catch (err) {
        showToast(err.message || 'Không thể dịch phụ đề. Hãy đảm bảo đang chạy qua localhost:3000.', 'error');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalHtml;
        }
      }
    }

    // Call Gemini API through Server Proxy
    async function callGemini(promptText) {
      if (!currentVideoData || !currentVideoData.items || currentVideoData.items.length === 0) {
        throw new Error('Video này không có phụ đề (transcript) để trích xuất bài học. Vui lòng thử video khác có bật phụ đề.');
      }

      // Build context from transcript with char limit & truncation notice
      const MAX_TRANSCRIPT_CHARS = 45000;
      let transcriptContext = '';
      let includedCount = 0;
      for (const item of currentVideoData.items) {
        const chunk = `[${formatSeconds(item.offset)}] ${item.text} `;
        if (transcriptContext.length + chunk.length > MAX_TRANSCRIPT_CHARS) break;
        transcriptContext += chunk;
        includedCount++;
      }
      if (includedCount < currentVideoData.items.length) {
        transcriptContext += `\n\n[Lưu ý: Video quá dài, đã trích xuất ${includedCount}/${currentVideoData.items.length} đoạn đầu tiên.]`;
      }

      const systemInstruction = `Bạn là Trợ lý phân tích kỹ thuật và cẩm nang thực chiến (Engineering Knowledge Specialist).
Nhiệm vụ: Trích xuất tri thức, phân tích bài học từ video YouTube cho người dùng ghi chép vào cẩm nang công việc.
Nguyên tắc viết theo Humanizer (Anti-AI Slop):
- Không dùng từ hoa mỹ, giật gân, đao to búa lớn.
- Trình bày trực diện: Bảng biểu, checklist, công thức, mốc thời gian (timestamp).
- Lọc bỏ lời chào hỏi, dạo đầu của video, vào thẳng bài học cốt lõi.
- Dùng ký tự Unicode (ví dụ: →, ≥, ≤) cho mũi tên và so sánh thông thường; chỉ dùng LaTeX ($...$) khi viết công thức toán học nhiều thành phần.`;

      const contents = [
        {
          role: 'user',
          parts: [{
            text: `${systemInstruction}\n\nTHÔNG TIN VIDEO:\nTiêu đề: ${currentVideoData ? currentVideoData.title : 'Chưa rõ'}\n\nLỜI THOẠI TRÍCH XUẤT (TRANSCRIPT):\n${transcriptContext}\n\nYÊU CẦU CỦA NGƯỜI DÙNG:\n${promptText}`
          }]
        }
      ];

      return await callGeminiApiProxy(contents);
    }

    // Quick Prompts
    function quickPrompt(type) {
      if (!currentVideoData) {
        showToast('Vui lòng nạp video YouTube trước.', 'warning');
        return;
      }
      let p = '';
      if (type === 'workout_routine') {
        p = 'Bóc tách lịch tập luyện, danh sách bài tập/động tác, số hiệp (sets), số lần (reps) hoặc thời gian nghỉ nếu có từ video này. Trình bày dưới dạng bảng hoặc checklist có mốc thời gian (timestamp) cụ thể.';
      } else if (type === 'core_lessons') {
        p = 'Rút ra 3-5 bài học cốt lõi nhất từ video này. Kèm mốc thời gian (timestamp) cụ thể và bảng tóm tắt ngắn gọn.';
      } else if (type === 'action_table') {
        p = 'Trích xuất toàn bộ công thức, thông số kỹ thuật, quy trình từng bước hoặc checklist hành động thực tế có trong video.';
      } else if (type === 'critical_analysis') {
        p = 'Chỉ ra các sai lầm thường gặp, cạm bẫy hoặc lưu ý quan trọng mà người làm thực tế cần tránh được nhắc đến.';
      } else if (type === 'article_outline') {
        p = 'Lập dàn ý chi tiết để viết thành một bài cẩm nang hoàn chỉnh từ video này. Bao gồm: (1) Tiêu đề bài viết đề xuất, (2) Mục tiêu & Đối tượng áp dụng, (3) Cấu trúc các phần chính/phụ kèm ý cốt lõi và mốc thời gian (timestamp) tham chiếu, (4) Các bảng biểu, checklist hoặc ví dụ thực tế cần đưa vào bài.';
      }
      runAiQuery(p);
    }

    async function sendAiQuestion() {
      const input = document.getElementById('aiUserInput');
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      await runAiQuery(q);
    }

    async function runAiQuery(promptText) {
      const chatArea = document.getElementById('aiChatArea');
      const sendBtn = document.getElementById('aiSendBtn');
      const saveBtn = document.getElementById('saveLessonBtn');
      const saveVideoBtn = document.getElementById('saveVideoNoteBtn');

      sendBtn.disabled = true;
      sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xs"></i>';

      // Append User message
      const userBox = document.createElement('div');
      userBox.className = 'p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border border-blue-200/50 dark:border-blue-900/50 text-xs';
      userBox.innerHTML = `<strong>Yêu cầu:</strong> ${escapeHtml(promptText)}`;
      chatArea.appendChild(userBox);

      // Append AI Loading box
      const aiBox = document.createElement('div');
      aiBox.className = 'p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs leading-relaxed';
      aiBox.innerHTML = '<span class="text-slate-400 font-mono"><i class="fa-solid fa-spinner fa-spin mr-1"></i>Đang suy nghĩ và phân tích...</span>';
      chatArea.appendChild(aiBox);
      chatArea.scrollTop = chatArea.scrollHeight;

      try {
        const answer = await callGemini(promptText);
        currentAiSummary = answer;
        if (typeof currentAiHistory === 'undefined') window.currentAiHistory = [];
        currentAiHistory.push({ prompt: promptText, answer });
        aiBox.innerHTML = marked.parse(answer);
        if (window.renderMathInElement) {
          renderMathInElement(aiBox, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false
          });
        }
        addCopyButtons(aiBox);

        // Hiển thị nút Lưu vào Video & Lưu Cẩm Nang
        if (saveVideoBtn) saveVideoBtn.classList.remove('hidden');
        if (saveBtn) saveBtn.classList.remove('hidden');

      } catch (err) {
        aiBox.innerHTML = `<span class="text-rose-500 font-mono"><i class="fa-solid fa-triangle-exclamation mr-1"></i>${err.message}</span>`;
      } finally {
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fa-solid fa-arrow-up text-xs"></i>';
        chatArea.scrollTop = chatArea.scrollHeight;
      }
    }

    // Save Lesson directly to hoc-hoi/ folder
    async function saveLessonToHandbook() {
      const historyList = (typeof currentAiHistory !== 'undefined' && currentAiHistory.length > 0)
        ? currentAiHistory
        : (currentAiSummary ? [{ prompt: 'Đúc kết cốt lõi', answer: currentAiSummary }] : []);

      if (historyList.length === 0) {
        showToast('Chưa có nội dung đúc kết từ AI.', 'warning');
        return;
      }

      const destChoice = prompt('Xuất bản thảo sang mục nào?\n1 = Cẩm nang (hoc-hoi)\n2 = Cá nhân (ca-nhan)', '1');
      if (!destChoice) return;
      const isPersonal = destChoice.trim() === '2';
      const targetDir = isPersonal ? 'ca-nhan' : 'hoc-hoi';
      const idPrefix = isPersonal ? 'CN-' : 'HH-';

      const defaultTitle = currentVideoData ? currentVideoData.title.slice(0, 40) : 'Bai hoc video';
      const userTitle = prompt('Nhập tiêu đề ngắn cho bản thảo (dùng cho tên file):', defaultTitle);
      if (!userTitle) return;

      const rawTags = prompt('Nhập 2-5 tags (cách nhau bởi dấu phẩy, chữ thường không dấu):', 'architecture, workflow');
      const tagsList = (rawTags || 'workflow')
        .split(',')
        .map(t => t.trim().toLowerCase().replace(/\s+/g, '-'))
        .filter(Boolean);

      const slug = userTitle.toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');

      // Tự động tìm mã tiếp theo
      const articles = (window.ARTICLES_DATABASE || []);
      const prefixArticles = articles.filter(a => a.id && a.id.startsWith(idPrefix));
      let nextNum = 1;
      if (prefixArticles.length > 0) {
        const nums = prefixArticles.map(a => parseInt(a.id.replace(idPrefix, ''), 10)).filter(n => !isNaN(n));
        if (nums.length > 0) nextNum = Math.max(...nums) + 1;
      }
      const nextId = `${idPrefix}${nextNum.toString().padStart(3, '0')}`;
      const filename = `ban-thao-${nextId.toLowerCase()}-${slug}.md`;

      const synthesizedBody = historyList.length === 1
        ? historyList[0].answer
        : historyList.map((item, idx) => `### ${idx + 1}. ${item.prompt}\n\n${item.answer}`).join('\n\n---\n\n');

      const today = new Date().toISOString().split('T')[0];
      const markdownPayload = `---
title: "${userTitle}"
id: "${nextId}"
category: "${targetDir}"
tags: [${tagsList.map(t => `"${t}"`).join(', ')}]
date: "${today}"
source: "${currentVideoData ? `https://www.youtube.com/watch?v=${currentVideoData.videoId}` : ''}"
---

# [${nextId}] ${userTitle}

> **Mã:** ${nextId} | **Ngày ghi nhận:** ${today} | **Nguồn:** [YouTube - ${currentVideoData ? currentVideoData.title : ''}](${currentVideoData ? `https://www.youtube.com/watch?v=${currentVideoData.videoId}` : '#'})

---

## 1. Bản Chất & Mục Tiêu Bài Học
Ghi nhận và đúc kết từ video phân tích: **${currentVideoData ? currentVideoData.title : ''}** (${currentVideoData ? currentVideoData.author : ''}).

---

## 2. Đúc Kết Cốt Lõi (AI Synthesis)

${synthesizedBody}

---

## 3. Checklist Ứng Dụng Thực Tế
- [ ] Thử nghiệm quy trình trên dự án thực tế.
- [ ] Kiểm chứng số liệu / công thức.
`;

      try {
        const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/api/save-lesson' : '/api/save-lesson';
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename, content: markdownPayload, targetDir })
        });
        const resData = await res.json();
        if (resData.success) {
          showToast(`Đã lưu bài học [${nextId}] vào hoc-hoi/${filename}`, 'success');
        } else {
          showToast('Lỗi lưu bài học: ' + (resData.error || 'Không xác định'), 'error');
        }
      } catch (e) {
        alert('Lỗi máy chủ khi lưu: ' + e.message);
      }
    }

    // Check Localhost Server Connection
    function checkLocalhostStatus() {
      const link = document.getElementById('localhostQuickLink');
      const text = document.getElementById('localhostStatusText');
      if (window.location.protocol === 'file:') {
        link.classList.remove('hidden');
        fetch('http://localhost:3000/data.js', { method: 'HEAD', mode: 'no-cors' })
          .then(() => {
            text.innerText = 'Localhost đang chạy (Chuyển sang)';
            link.className = "h-7 px-2.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 text-[11px] font-medium transition-all";
          })
          .catch(() => {
            text.innerText = 'Chưa bật server (Chạy start.bat)';
            link.className = "h-7 px-2.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1.5 text-[11px] font-medium transition-all";
          });
      } else {
        link.classList.add('hidden');
      }
    }

    // ==================== HANDBOOK AI RAG SYSTEM ====================

    function askHandbookAi(sampleQuestion) {
      const input = document.getElementById('handbookAiInput');
      if (input) {
        input.value = sampleQuestion;
        sendHandbookAiQuestion();
      }
    }

    async function sendHandbookAiQuestion() {
      const input = document.getElementById('handbookAiInput');
      const question = input.value.trim();
      if (!question) return;
      input.value = '';

      const chatArea = document.getElementById('handbookChatArea');
      const sendBtn = document.getElementById('handbookAiSendBtn');

      sendBtn.disabled = true;
      sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xs"></i>';

      // 1. User Message
      const userBox = document.createElement('div');
      userBox.className = 'p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border border-blue-200/50 dark:border-blue-900/50 text-xs';
      userBox.innerHTML = `<strong>Bạn:</strong> ${question}`;
      chatArea.appendChild(userBox);

      // 2. AI Loading Box
      const aiBox = document.createElement('div');
      aiBox.className = 'p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs leading-relaxed';
      aiBox.innerHTML = '<span class="text-slate-400 font-mono"><i class="fa-solid fa-spinner fa-spin mr-1"></i>Đang đối chiếu Cẩm nang...</span>';
      chatArea.appendChild(aiBox);
      chatArea.scrollTop = chatArea.scrollHeight;

      try {
        // 3. Prepare Knowledge Base Context (RAG)
        const articles = window.ARTICLES_DATABASE || [];
        const knowledgeBaseText = articles.map(a => {
          return `--- TÀI LIỆU [${a.id}] : ${a.title} ---\nChủ đề: ${a.category} | Tags: ${(a.tags || []).join(', ')}\nNội dung tóm tắt & chi tiết:\n${(a.content || a.summary || '').slice(0, 3000)}`;
        }).join('\n\n');

        const systemInstruction = `Bạn là Trợ lý Cố vấn Kỹ thuật cấp cao (Second Brain AI) kiêm Chuyên gia Thực chiến.
Nhiệm vụ: Trả lời câu hỏi của người dùng một cách chính xác, sắc bén và thực tế nhất.

Nguyên tắc xử lý theo Chế độ Kép (Hybrid Knowledge Mode):
1. **Ưu tiên tri thức nội bộ:** Nếu câu hỏi liên quan đến nội dung có trong KHO TRI THỨC CẨM NANG bên dưới, BẮT BUỘC ưu tiên trả lời theo tài liệu đó và trích dẫn rõ mã tài liệu (ví dụ: *Theo [KN-001]*, *Theo [KN-002]*...).
2. **Mở rộng tri thức tổng quát:** Nếu câu hỏi nằm ngoài hoặc mở rộng hơn so với cẩm nang (về lập trình, marketing, thuật toán, công nghệ mới, hệ thống...), HÃY SỬ DỤNG TOÀN BỘ TRI THỨC CHUYÊN SÂU CỦA BẠN để giải đáp cặn kẽ, đầy đủ và chuẩn xác nhất cho người dùng. Kèm theo một dòng ngắn ở đầu: *(Mở rộng ngoài cẩm nang)*.
3. **Quy chuẩn phong cách (Anti-AI Slop & Humanizer):**
   - Vào thẳng trọng tâm, không chào hỏi rườm rà.
   - Trình bày dạng bảng so sánh, checklist [ ] hoặc code snippet nếu hữu ích.
   - Viết rõ ràng, văn phong kỹ sư thực chiến, không lý thuyết sáo rỗng.`;

        const contents = [
          {
            role: 'user',
            parts: [{
              text: `${systemInstruction}\n\nKHO TRI THỨC NỘI BỘ (CẨM NANG LÀM VIỆC):\n${knowledgeBaseText}\n\nCÂU HỎI CỦA NGƯỜI DÙNG:\n${question}`
            }]
          }
        ];

        const text = await callGeminiApiProxy(contents);

        aiBox.innerHTML = marked.parse(text);
        addCopyButtons(aiBox);

        // KaTeX Math
        if (window.renderMathInElement) {
          try {
            renderMathInElement(aiBox, {
              delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
              ],
              throwOnError: false
            });
          } catch (e) {}
        }

      } catch (err) {
        aiBox.innerHTML = `<span class="text-rose-500 font-mono"><i class="fa-solid fa-triangle-exclamation mr-1"></i>${err.message}</span>`;
      } finally {
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fa-solid fa-arrow-up text-xs"></i>';
        chatArea.scrollTop = chatArea.scrollHeight;
      }
    }

    // ==================== CREATE ARTICLE MODAL LOGIC ====================

    function openCreateArticleModal() {
      document.getElementById('createArticleModal').classList.remove('hidden');
      const input = document.getElementById('newArticleTitleInput');
      input.value = '';
      setTimeout(() => input.focus(), 150);
    }

    function closeCreateArticleModal() {
      document.getElementById('createArticleModal').classList.add('hidden');
    }

    async function submitCreateArticle() {
      const titleInput = document.getElementById('newArticleTitleInput');
      const title = titleInput.value.trim();
      if (!title) {
        alert('Vui lòng nhập tiêu đề cho bài viết mới.');
        titleInput.focus();
        return;
      }

      const categoryElem = document.querySelector('input[name="newArticleCategory"]:checked');
      const category = categoryElem ? categoryElem.value : 'kinh-nghiem';
      const btn = document.getElementById('submitCreateBtn');

      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xs"></i><span>Đang tạo...</span>';

      try {
        const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/api/create-article' : '/api/create-article';
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ category, title })
        });

        const data = await res.json();
        if (data.error) {
          alert('Không thể tạo bài viết: ' + data.error);
          return;
        }

        closeCreateArticleModal();

        // Tạo item mới vào ARTICLES_DATABASE tạm thời để load ngay
        const newArticle = {
          id: data.id,
          title: title,
          category: category,
          path: data.path,
          content: data.content,
          summary: data.content
        };

        window.ARTICLES_DATABASE = window.ARTICLES_DATABASE || [];
        window.ARTICLES_DATABASE.push(newArticle);

        // Chuyển filter về category tương ứng hoặc 'all'
        setFilter(category);
        selectArticle(data.id);

        // Mở trực tiếp chế độ chỉnh sửa để người dùng viết bài ngay
        toggleArticleEdit(true);

      } catch (err) {
        alert('Lỗi kết nối máy chủ: ' + err.message);
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-arrow-right text-xs"></i><span>Tạo & Mở Soạn Thảo</span>';
      }
    }

    // Keyboard Shortcuts (/, [, K, Shift+D)
    window.addEventListener('keydown', (e) => {
      // Phím Shift + D: Chuyển đổi giao diện Sáng / Tối
      if (e.shiftKey && (e.key === 'D' || e.key === 'd') && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        toggleTheme();
        return;
      }

      // Phím ESC để thoát Zen Mode hoặc đóng các Drawer mở
      if (e.key === 'Escape') {
        if (isZenMode) toggleZenMode();
        if (isTOCOpen) toggleTOC();
        if (isAiDrawerOpen) toggleAiAssistant();
        return;
      }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (currentView !== 'handbook') switchView('handbook');
        const searchInput = document.getElementById('searchInput');
        if (!isSidebarOpen) toggleSidebar();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === '[' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (currentView === 'handbook') toggleSidebar();
      } else if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey || document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA')) {
        if (!e.ctrlKey && !e.metaKey && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
        e.preventDefault();
        toggleAiAssistant();
      }
    });

    // Init
    let skipNextLiveReloadUntil = 0;

    // Tự động kết nối Server-Sent Events (SSE) để tự động reload khi markdown thay đổi
    function initLiveReload() {
      if (!window.EventSource) return;
      try {
        const es = new EventSource('/api/events');
        es.addEventListener('reload', (e) => {
          if (Date.now() < skipNextLiveReloadUntil) {
            console.log('[LIVE RELOAD] Bỏ qua reload do vừa tự lưu bài viết.');
            return;
          }
          console.log('[LIVE RELOAD] Phát hiện thay đổi tài liệu, đang nạp lại trang...');
          window.location.reload();
        });
        es.onerror = () => {
          // Khi server tắt hoặc chạy qua file:// thì tự động đóng kết nối nhẹ nhàng
          es.close();
        };
      } catch (err) {}
    }

    window.addEventListener('DOMContentLoaded', () => {
      initLiveReload();
      initTheme();
      checkLocalhostStatus();
      updateTopicDropdown();
      renderList();
      
      const articles = (window.ARTICLES_DATABASE || []);
      const urlParams = new URLSearchParams(window.location.search);
      const targetId = urlParams.get('id');
      const viewParam = urlParams.get('view');

      if (targetId && articles.some(a => a.id === targetId)) {
        switchView('handbook');
        selectArticle(targetId);
      } else if (viewParam === 'handbook') {
        switchView('handbook');
        if (articles.length > 0) selectArticle(articles[0].id);
      } else if (viewParam === 'youtube') {
        switchView('youtube');
      } else {
        // Mặc định vào Trang chủ Tổng quan
        switchView('home');
        if (articles.length > 0) {
          selectedId = articles[0].id; // chuẩn bị sẵn
        }
      }

      // Back to Top button & Reading Progress Bar for reading area
      const previewContainer = document.getElementById('previewContainer');
      const backToTopBtn = document.getElementById('backToTopBtn');
      const readingProgressBar = document.getElementById('readingProgressBar');
      if (previewContainer) {
        previewContainer.addEventListener('scroll', () => {
          if (backToTopBtn) {
            const show = previewContainer.scrollTop > 300;
            backToTopBtn.classList.toggle('opacity-0', !show);
            backToTopBtn.classList.toggle('pointer-events-none', !show);
            backToTopBtn.classList.toggle('translate-y-2', !show);
          }
          if (readingProgressBar) {
            const maxScroll = previewContainer.scrollHeight - previewContainer.clientHeight;
            const percent = maxScroll > 0 ? Math.min(100, Math.round((previewContainer.scrollTop / maxScroll) * 100)) : 0;
            readingProgressBar.style.width = `${percent}%`;
          }
        });
      }
    });

    function scrollToTop() {
      const previewContainer = document.getElementById('previewContainer');
      if (previewContainer) {
        previewContainer.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    function toggleYtAiExpand() {
      const panel = document.getElementById('ytRightPanel');
      const btn = document.getElementById('ytExpandBtn');
      if (!panel) return;
      const isExpanded = panel.classList.toggle('lg:w-[55%]');
      panel.classList.toggle('xl:w-[60%]', isExpanded);
      panel.classList.toggle('lg:w-80', !isExpanded);
      panel.classList.toggle('xl:w-96', !isExpanded);
      if (btn) {
        btn.innerHTML = isExpanded
          ? '<i class="fa-solid fa-down-left-and-up-right-to-center text-[10px]"></i>'
          : '<i class="fa-solid fa-up-right-and-down-left-from-center text-[10px]"></i>';
      }
    }

    // Persist & restore Video Hub AI chat per videoId
    (function setupYtChatPersistence() {
      const chatArea = document.getElementById('aiChatArea');
      if (!chatArea) return;
      const STORAGE_KEY = 'devvault_yt_last_chat';
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && saved.trim()) {
          chatArea.innerHTML = saved;
        }
      } catch (e) {}

      const observer = new MutationObserver(() => {
        if (chatArea.querySelector('.fa-spinner')) return;
        try {
          localStorage.setItem(STORAGE_KEY, chatArea.innerHTML);
        } catch (e) {}
      });
      observer.observe(chatArea, { childList: true, subtree: true });
    })();
