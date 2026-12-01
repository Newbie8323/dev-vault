/**
 * Backup & Restore localStorage workspace state (pinned articles, checklists, YouTube, SR queue, theme).
 */

function exportWorkspaceState() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key) continue;
    data[key] = localStorage.getItem(key);
  }
  const payload = {
    app: 'DevVault',
    exportedAt: new Date().toISOString(),
    localStorage: data
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `devvault-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  if (typeof showToast === 'function') showToast('Đã xuất file backup DevVault!', 'success');
}

function importWorkspaceState() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const state = parsed?.localStorage;
      if (!state || typeof state !== 'object') {
        throw new Error('File backup không đúng định dạng DevVault.');
      }
      Object.entries(state).forEach(([k, v]) => {
        if (typeof v === 'string') localStorage.setItem(k, v);
      });
      if (typeof showToast === 'function') showToast('Khôi phục thành công! Đang tải lại...', 'success');
      setTimeout(() => window.location.reload(), 600);
    } catch (err) {
      if (typeof showToast === 'function') showToast('Lỗi import: ' + err.message, 'error');
    }
  };
  input.click();
}
