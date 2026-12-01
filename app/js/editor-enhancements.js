/**
 * Live Editor enhancements: Clipboard Image Paste (Ctrl+V) & Taxonomy/Link Linter.
 */

function lintArticleContent(mdText) {
  const issues = [];
  const raw = String(mdText || '');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fmMatch) {
    const fm = fmMatch[1];
    const tagsMatch = fm.match(/tags:\s*\[([^\]]*)\]/i);
    if (tagsMatch) {
      const tags = tagsMatch[1].split(',').map(t => t.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
      if (tags.length < 2 || tags.length > 5) {
        issues.push(`Số lượng tags nên từ 2–5 (hiện có ${tags.length}).`);
      }
      const badTags = tags.filter(t => /[A-ZÀ-Ỹ\s]/.test(t));
      if (badTags.length > 0) {
        issues.push(`Tag không chuẩn (chữ hoa/dấu/khoảng trắng): ${badTags.join(', ')}`);
      }
    }
  }

  const knownIds = new Set((window.ARTICLES_DATABASE || []).map(a => a.id));
  const refRegex = /\[\[([A-Za-z0-9_-]+)\]\]/g;
  let m;
  while ((m = refRegex.exec(raw)) !== null) {
    const refId = m[1].toUpperCase();
    if (!knownIds.has(refId)) {
      issues.push(`Link nội bộ [[${m[1]}]] không tồn tại.`);
    }
  }
  return issues;
}

function initEditorEnhancements() {
  const textarea = document.getElementById('rawArticleInput');
  if (!textarea || textarea.dataset.enhanced === '1') return;
  textarea.dataset.enhanced = '1';

  textarea.addEventListener('paste', async (e) => {
    const items = Array.from(e.clipboardData?.items || []);
    const imgItem = items.find(it => it.type.startsWith('image/'));
    if (!imgItem) return;

    e.preventDefault();
    const file = imgItem.getAsFile();
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/api/upload-image' : '/api/upload-image';
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name || 'clipboard.png', dataUrl: reader.result })
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || 'Upload thất bại');

        const mdImg = `![image](${data.url})`;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.slice(0, start) + mdImg + textarea.value.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + mdImg.length;
        if (typeof updateEditorPreview === 'function') updateEditorPreview();
        if (typeof showToast === 'function') showToast('Đã dán & lưu ảnh vào app/assets/', 'success');
      } catch (err) {
        if (typeof showToast === 'function') showToast('Lỗi dán ảnh: ' + err.message, 'error');
      }
    };
    reader.readAsDataURL(file);
  });

  textarea.addEventListener('input', () => {
    const badge = document.getElementById('editorLintBadge');
    if (!badge) return;
    const issues = lintArticleContent(textarea.value);
    if (issues.length === 0) {
      badge.textContent = '✓ Chuẩn Taxonomy & Links';
      badge.className = 'text-[11px] text-emerald-600 dark:text-emerald-400';
      badge.title = '';
    } else {
      badge.textContent = `⚠ ${issues.length} cảnh báo chuẩn bài`;
      badge.className = 'text-[11px] text-amber-600 dark:text-amber-400 cursor-help';
      badge.title = issues.join('\n');
    }
  });
}
