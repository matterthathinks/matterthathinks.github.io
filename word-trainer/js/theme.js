/* Light and dark mode. Follows the device until you choose. */
(function () {
  const KEY = 'wordTrainer.theme';
  const root = document.documentElement;
  const system = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  try {
    const t = localStorage.getItem(KEY);
    if (t) root.dataset.theme = t;
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.getElementById('theme');
    const label = () => {
      b.textContent = (root.dataset.theme || system()) === 'dark' ? 'Light mode' : 'Dark mode';
    };
    b.onclick = (ev) => {
      ev.stopPropagation();
      root.dataset.theme = (root.dataset.theme || system()) === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(KEY, root.dataset.theme);
      } catch (e) {}
      label();
    };
    label();
  });
})();
