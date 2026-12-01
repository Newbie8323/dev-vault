/**
 * Theme management (Dark / Light mode) utilities.
 */

function applyColorSchemeMeta(isDark) {
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', isDark ? 'dark' : 'light');
}

function initTheme() {
  const isDark = localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', isDark);
  applyColorSchemeMeta(isDark);
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.className = isDark
      ? 'fa-regular fa-sun text-xs text-amber-400'
      : 'fa-regular fa-moon text-xs text-slate-500';
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  applyColorSchemeMeta(isDark);
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.className = isDark
      ? 'fa-regular fa-sun text-xs text-amber-400'
      : 'fa-regular fa-moon text-xs text-slate-500';
  }
}
