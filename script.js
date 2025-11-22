// Theme toggle + persistence + small responsive helpers
(function(){
  const root = document.documentElement;
  const KEY = 'bukidknown-theme';

  // apply saved theme or default to dark
  const saved = localStorage.getItem(KEY);
  const initial = saved || 'dark';
  root.setAttribute('data-theme', initial);

  // expose toggle function
  function toggleTheme(){
    const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', current);
    localStorage.setItem(KEY, current);
    updateToggleButton();
  }

  function updateToggleButton(){
    const btn = document.getElementById('theme-toggle');
    if(!btn) return;
    const theme = root.getAttribute('data-theme');
    btn.textContent = theme === 'dark' ? '🌙 Dark' : '☀️ Light';
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  // if nav button present, wire it
  document.addEventListener('DOMContentLoaded', function(){
    const btn = document.getElementById('theme-toggle');
    if(btn) btn.addEventListener('click', toggleTheme);
    updateToggleButton();
  });

  // Expose for debugging if needed
  window.bukidknownTheme = { toggle: toggleTheme };
})();