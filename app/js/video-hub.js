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
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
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
        aiBox.innerHTML = renderSafeMarkdown(answer);
        renderMathSafely(aiBox);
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
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const resData = await res.json();
        if (resData.success) {
          showToast(`Đã lưu bài học [${nextId}] vào hoc-hoi/${filename}`, 'success');
        } else {
          showToast('Lỗi lưu bài học: ' + (resData.error || 'Không xác định'), 'error');
        }
      } catch (e) {
        showToast('Lỗi máy chủ khi lưu: ' + e.message, 'error');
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

