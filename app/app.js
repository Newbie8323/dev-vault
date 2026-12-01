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

    function isLocalServerHost() {
      const host = window.location.hostname;
      return host === 'localhost' || host === '127.0.0.1';
    }

    function resolveApiUrl(endpoint) {
      return window.location.protocol === 'file:' ? `http://localhost:3000${endpoint}` : endpoint;
    }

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

      let rawText = item.content || item.summary || '';
      if (typeof rawText === 'string') {
        rawText = rawText.replace(/\\n/g, '\n');
      }
      contentElem.innerHTML = renderSafeMarkdown(rawText);

      if (!item.content && window.DevVault && window.DevVault.loadArticleContent) {
        window.DevVault.loadArticleContent(item).then(loaded => {
          if (loaded && contentElem) {
            contentElem.innerHTML = renderSafeMarkdown(loaded.replace(/\\n/g, '\n'));
          }
        });
      }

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

      // Knowledge Graph: Backlinks, Related Articles & Spaced Repetition
      const backlinks = Array.isArray(item.backlinks) ? item.backlinks : [];
      const related = Array.isArray(item.related) ? item.related : [];
      const inReview = typeof isArticleInReviewQueue === 'function' && isArticleInReviewQueue(item.id);
      const graphFooter = document.createElement('div');
      graphFooter.className = 'mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4 not-prose';
      graphFooter.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Knowledge Graph & Ôn tập</span>
          <button type="button" id="toggleSrBtn" onclick="const active = toggleReviewQueue('${item.id}'); this.innerHTML = active ? '<i class=\\'fa-solid fa-brain\\'></i> Đang trong lịch ôn tập' : '<i class=\\'fa-regular fa-bell\\'></i> Thêm vào lịch ôn tập';"
            class="px-2.5 py-1 rounded-md text-xs font-medium border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 flex items-center gap-1.5">
            ${inReview ? '<i class="fa-solid fa-brain"></i> Đang trong lịch ôn tập' : '<i class="fa-regular fa-bell"></i> Thêm vào lịch ôn tập'}
          </button>
        </div>
        ${backlinks.length > 0 ? `
          <div>
            <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Được nhắc tới tại (${backlinks.length})</div>
            <div class="flex flex-wrap gap-2">
              ${backlinks.map(b => `<button type="button" onclick="selectArticle('${b.id}')" class="px-2.5 py-1 rounded-md text-xs bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">[${escapeHtml(b.id)}] ${escapeHtml(b.title)}</button>`).join('')}
            </div>
          </div>
        ` : ''}
        ${related.length > 0 ? `
          <div>
            <div class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Bài viết liên quan</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              ${related.map(r => `<button type="button" onclick="selectArticle('${r.id}')" class="text-left p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 hover:bg-blue-50 dark:hover:bg-blue-950/30 border border-slate-200 dark:border-slate-800 transition-colors"><div class="text-[10px] font-mono text-blue-500">${escapeHtml(r.id)}</div><div class="text-xs font-medium text-slate-800 dark:text-slate-100 line-clamp-2">${escapeHtml(r.title)}</div></button>`).join('')}
            </div>
          </div>
        ` : ''}
      `;
      contentElem.appendChild(graphFooter);

      // Scroll top
      document.getElementById('previewContainer').scrollTop = 0;

      // Update Pin Button State
      updatePinButtonState();

      // Đóng chế độ edit nếu đang mở bài cũ
      if (isEditingArticle) {
        toggleArticleEdit(false);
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
      userBox.innerHTML = `<strong>Bạn:</strong> ${escapeHtml(question)}`;
      chatArea.appendChild(userBox);

      // 2. AI Loading Box
      const aiBox = document.createElement('div');
      aiBox.className = 'p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs leading-relaxed';
      aiBox.innerHTML = '<span class="text-slate-400 font-mono"><i class="fa-solid fa-spinner fa-spin mr-1"></i>Đang đối chiếu Cẩm nang...</span>';
      chatArea.appendChild(aiBox);
      chatArea.scrollTop = chatArea.scrollHeight;

      try {
        // 3. Prepare Knowledge Base Context (Local BM25 RAG - Top 5 bài liên quan)
        const articles = window.ARTICLES_DATABASE || [];
        const topArticles = typeof searchVaultBM25 === 'function'
          ? searchVaultBM25(question, 5)
          : articles.slice(0, 5);
        const knowledgeBaseText = topArticles.map(a => {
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

        aiBox.innerHTML = renderSafeMarkdown(text);
        addCopyButtons(aiBox);
        renderMathSafely(aiBox);

      } catch (err) {
        aiBox.innerHTML = `<span class="text-rose-500 font-mono"><i class="fa-solid fa-triangle-exclamation mr-1"></i>${err.message}</span>`;
      } finally {
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fa-solid fa-arrow-up text-xs"></i>';
        chatArea.scrollTop = chatArea.scrollHeight;
      }
    }

    let skipNextLiveReloadUntil = 0;

    // Tự động kết nối Server-Sent Events (SSE) để tự động reload khi markdown thay đổi
    function initLiveReload() {
      if (!window.EventSource || !isLocalServerHost()) return;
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
          chatArea.innerHTML = sanitizeHtmlFragment(saved);
        }
      } catch (e) {
        console.warn('[ChatPersistence] Không thể khôi phục lịch sử chat:', e);
      }

      let saveTimer = null;
      const observer = new MutationObserver(() => {
        if (chatArea.querySelector('.fa-spinner')) return;
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
          try {
            localStorage.setItem(STORAGE_KEY, sanitizeHtmlFragment(chatArea.innerHTML));
          } catch (e) {
            console.warn('[ChatPersistence] Không thể lưu lịch sử chat:', e);
          }
        }, 300);
      });
      observer.observe(chatArea, { childList: true, subtree: true });
    })();
