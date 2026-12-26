/* Portfolio homepage behaviour. Each feature is one small function. */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const mobile = window.matchMedia('(max-width: 900px)');

  // Theme toggle: remembers the choice, falls back quietly if storage is blocked.
  function initTheme() {
    const btn = $('#theme-toggle');
    const sync = () => {
      const light = root.dataset.theme === 'light';
      btn.setAttribute('aria-pressed', String(light));
      btn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    };
    btn.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      sync();
    });
    sync();
  }

  // Mobile menu and the "More" dropdown.
  function initMenus() {
    const btn = $('#menu-btn'), nav = $('#site-nav');
    const more = $('.more'), moreBtn = $('.more-btn');
    const closeMenu = () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    const closeMore = () => { more.classList.remove('open'); moreBtn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    moreBtn.addEventListener('click', () => {
      const open = more.classList.toggle('open');
      moreBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { closeMenu(); closeMore(); } });
    document.addEventListener('click', e => { if (!more.contains(e.target)) closeMore(); });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (nav.classList.contains('open')) { closeMenu(); btn.focus(); }
      closeMore();
    });
    mobile.addEventListener('change', () => { closeMenu(); closeMore(); });
  }

  // Reveal sections once as they scroll into view.
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  }

  // Highlight the nav link for the section currently in view.
  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const links = $$('.site-nav a[href^="#"]');
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id));
      links.forEach(a => { if (a.getAttribute('aria-current') !== null) a.setAttribute('aria-current', 'true'); });
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['about', 'projects', 'research', 'achievements', 'leadership', 'beyond', 'resume', 'contact']
      .forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // If portrait.jpg is missing, remove the broken image so the initials show.
  function initPortrait() {
    const img = $('.portrait img');
    if (!img) return;
    const drop = () => img.remove();
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
  }

  $('#year').textContent = new Date().getFullYear();
  initTheme(); initMenus(); initReveal(); initScrollSpy(); initPortrait();
})();
