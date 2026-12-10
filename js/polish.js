/* Golden Developers — polish layer: scroll reveals, hero text entrance, header state.
   Purely additive. If this file fails to load, the site still works and everything stays visible. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header gains depth once the page is scrolled; back-to-top appears further down. */
  const header = document.querySelector('.header');
  const top = document.createElement('button');
  top.type = 'button'; top.className = 'gd-top'; top.setAttribute('aria-label', 'Back to top'); top.textContent = '↑';
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' }));
  document.body.append(top);
  const onScroll = () => {
    header?.classList.toggle('gd-scrolled', scrollY > 24);
    top.classList.toggle('gd-show', scrollY > innerHeight * 1.2);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('gd-motion');
  addEventListener('hashchange', () => root.classList.add('gd-ready'), { once: true });

  /* Hero copy rises in again each time the slide changes. */
  const heroParts = ['hero-eyebrow', 'hero-title', 'hero-copy'].map(id => document.getElementById(id)).filter(Boolean);
  const actions = document.querySelector('.company-hero .hero-actions');
  const playHero = () => heroParts.forEach((el, i) => {
    el.classList.remove('gd-hero-in'); void el.offsetWidth;
    el.classList.add('gd-hero-in', 'gd-d' + i);
  });
  if (heroParts.length) {
    /* The first slide is shown as-is; the entrance plays on later slide changes. */
    new MutationObserver(playHero).observe(heroParts[1], { childList: true, characterData: true, subtree: true });
  }

  /* Scroll reveal: single blocks, plus grids whose children arrive in sequence. */
  const single = [
    '.section-head', '.intro > *', '.project-row', '.film-source-note', '.portfolio-note',
    '.j-feature', '.j-bottom', '.j-editorial', '.visit-inner > *', '.contact-intro', '.enquiry-form',
    '.plan-card', '.plot-selector', '.location-map', '.location-copy', '.film-wide', '.film-tools',
    '.project-banner-copy', '.project-banner-image', '.j-masthead', '.footer-main > *', '.gallery-note'
  ];
  const groups = [
    '.portfolio-grid', '.approach-grid', '.film-facts', '.size-cards', '.gallery-grid',
    '.document-grid', '.company-band-grid', '.connections', '.j-home .j-card-grid'
  ];
  const targets = new Set();
  document.querySelectorAll(single.join(',')).forEach(el => targets.add(el));
  groups.forEach(sel => document.querySelectorAll(sel).forEach(grid => {
    [...grid.children].forEach((child, i) => {
      child.style.setProperty('--gd-delay', Math.min(i, 5) * 0.09 + 's');
      targets.add(child);
    });
  }));
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('gd-in'); io.unobserve(entry.target);
    /* Drop the stagger delay afterwards so hover transitions respond immediately. */
    setTimeout(() => entry.target.style.removeProperty('--gd-delay'), 1400);
  }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(el => { el.classList.add('gd-reveal'); io.observe(el); });

  /* Lazy images fade in when they finish loading rather than popping. */
  document.querySelectorAll('.portfolio-picture img, .j-cover img, .gallery-tile img, .j-cover-wide img').forEach(img => {
    img.classList.add('gd-img');
    const done = () => img.classList.add('gd-loaded');
    if (img.complete && img.naturalWidth > 1) done();
    img.addEventListener('load', done); img.addEventListener('error', done);
  });
})();
