// Theme switch, and opening or closing the notes
(() => {
  const root = document.documentElement, b = document.getElementById('theme'), key = 'ai-maths-theme', names = { auto: 'Theme: auto', light: 'Theme: light', dark: 'Theme: dark' }, next = { auto: 'light', light: 'dark', dark: 'auto' };
  const now = () => root.dataset.theme || 'auto', label = () => { b.textContent = names[now()]; b.setAttribute('aria-label', names[now()] + '. Change to ' + next[now()]); };
  b.onclick = () => { const t = next[now()]; if (t === 'auto') delete root.dataset.theme; else root.dataset.theme = t; try { t === 'auto' ? localStorage.removeItem(key) : localStorage.setItem(key, t); } catch (e) { } label(); }; label();
  const notes = [...document.querySelectorAll('details.note')]; document.querySelectorAll('[data-notes]').forEach(x => x.onclick = () => notes.forEach(d => { d.open = x.dataset.notes === 'open'; }));
  const reveal = () => { const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!t) return; for (let d = t.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; t.scrollIntoView(); };
  addEventListener('hashchange', reveal); document.querySelectorAll('nav.toc a').forEach(a => a.addEventListener('click', () => setTimeout(reveal))); reveal();
  let shut = []; addEventListener('beforeprint', () => { shut = [...document.querySelectorAll('details:not([open])')]; shut.forEach(d => { d.open = true; }); }); addEventListener('afterprint', () => shut.forEach(d => { d.open = false; }));
})();
