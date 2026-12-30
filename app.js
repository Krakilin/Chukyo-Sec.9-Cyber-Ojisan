'use strict';
const button = document.getElementById('theme');
function show(theme) {
  document.documentElement.dataset.theme = theme;
  button.textContent = theme === 'dark' ? '明るく' : '暗く';
}
let initial = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
try {
  const saved = localStorage.getItem('theme');
  if (['dark','light'].includes(saved)) initial = saved;
} catch {}
show(initial);
button.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  show(next);
  try { localStorage.setItem('theme', next); } catch {}
});
