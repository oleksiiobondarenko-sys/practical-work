const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

// Відкриває або закриває мобільне меню
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

// Меню закривається після кліку на пункт або натискання Esc
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Підставляє поточний рік у підвал
document.getElementById('year').textContent = new Date().getFullYear();
