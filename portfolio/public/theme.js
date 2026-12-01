(() => {
  const key = 'portfolio-theme';
  const root = document.documentElement;
  const defaultTheme = root.dataset.themeDefault || 'dark';

  function applyTheme(theme) {
    root.dataset.theme = theme === 'light' || theme === 'dark' ? theme : defaultTheme;
    const light = root.dataset.theme === 'light';
    const button = document.querySelector('[data-theme-toggle]');
    if (button) button.setAttribute('aria-pressed', String(light));
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = light ? '#f8f7f4' : '#000000';
  }

  try {
    applyTheme(localStorage.getItem(key));
  } catch {
    applyTheme(defaultTheme);
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(root.dataset.theme);
    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // The theme can still change for the current page when storage is unavailable.
      }
      document.dispatchEvent(new Event('portfolio:themechange'));
    });
  });

  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    applyTheme(event.newValue);
    document.dispatchEvent(new Event('portfolio:themechange'));
  });
})();
