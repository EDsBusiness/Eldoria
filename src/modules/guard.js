export function initGuard() {
  document.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && k === 'u')) {
      e.preventDefault();
      location.reload();
    }
  });
  document.addEventListener('contextmenu', e => {
    e.preventDefault();
    location.reload();
  });
}
