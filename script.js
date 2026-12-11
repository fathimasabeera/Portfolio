const root = document.documentElement;
const themeBtn = document.getElementById('theme');
const menuBtn = document.getElementById('menu');
const nav = document.getElementById('links');

const setLabel = () => {
  themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
};
setLabel();

themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
  setLabel();
});

const closeMenu = () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
};
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

const links = [...nav.querySelectorAll('a[href^="#"]')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();
