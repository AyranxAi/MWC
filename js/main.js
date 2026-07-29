/* Miravista Wellness Clinic — design study interactions */

/* ---------- hero slideshow: crossfade, arrows, auto-advance ---------- */
(() => {
  const slides = [...document.querySelectorAll('.hero-slide')];
  const idxEl = document.querySelector('.hero-idx');
  let i = 0, timer;

  const show = (n) => {
    slides[i].classList.remove('is-active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-active');
    idxEl.textContent = i + 1;
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 5500); };

  document.querySelector('.hero-prev').addEventListener('click', () => { show(i - 1); auto(); });
  document.querySelector('.hero-next').addEventListener('click', () => { show(i + 1); auto(); });
  auto();
})();

/* ---------- kind words carousel ---------- */
(() => {
  const quotes = [...document.querySelectorAll('.kw-quote')];
  const viewport = document.querySelector('.kw-viewport');
  let i = 0;

  // size the viewport to the tallest quote so arrows don't jump
  const fit = () => {
    let h = 0;
    quotes.forEach(q => {
      q.style.position = 'static';
      h = Math.max(h, q.offsetHeight);
      q.style.position = '';
    });
    viewport.style.minHeight = h + 'px';
  };
  fit();
  addEventListener('resize', fit);

  const show = (n) => {
    quotes[i].classList.remove('is-active');
    i = (n + quotes.length) % quotes.length;
    quotes[i].classList.add('is-active');
  };
  document.querySelector('.kw-prev').addEventListener('click', () => show(i - 1));
  document.querySelector('.kw-next').addEventListener('click', () => show(i + 1));
})();

/* ---------- scroll reveal ---------- */
(() => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

/* ---------- burger / mobile menu ---------- */
(() => {
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');
  const toggle = (open) => {
    menu.hidden = !open;
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle(false);
  burger.addEventListener('click', () => toggle(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.tagName === 'A') toggle(false); });
})();

/* ---------- newsletter modal ---------- */
(() => {
  const backdrop = document.querySelector('.modal-backdrop');
  const close = () => { backdrop.hidden = true; document.body.style.overflow = ''; };

  setTimeout(() => {
    if (sessionStorage.getItem('nl-seen')) return;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    sessionStorage.setItem('nl-seen', '1');
  }, 3500);

  backdrop.querySelector('.modal-close').addEventListener('click', close);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !backdrop.hidden) close(); });
})();

/* ---------- forms are decorative in this study ---------- */
document.querySelectorAll('form').forEach(f =>
  f.addEventListener('submit', (e) => e.preventDefault())
);
