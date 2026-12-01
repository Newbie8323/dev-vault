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
        if (typeof initEditorEnhancements === 'function') initEditorEnhancements();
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
      livePreview.innerHTML = renderSafeMarkdown(textarea.value || '');
      renderMathSafely(livePreview);
    }

    async function saveCurrentArticleEdit() {
      if (!selectedId) return;
      const articles = (window.ARTICLES_DATABASE || []);
      const item = articles.find(a => a.id === selectedId);
      if (!item || !item.path) {
        showToast('Không tìm thấy đường dẫn file bài viết để lưu.', 'error');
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

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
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

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.error) {
          showToast('Không thể tạo bài viết: ' + data.error, 'error');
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
        showToast('Lỗi kết nối máy chủ: ' + err.message, 'error');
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
