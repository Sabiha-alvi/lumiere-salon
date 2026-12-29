// ==========================================================================
// Lumière Beauty Atelier — Shared behaviour
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Nav: scrolled state ---------- */
  const nav = document.getElementById('siteNav');
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Nav: mobile toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Hero decorative art (home page) ---------- */
  const heroArt = document.getElementById('heroArt');
  if (heroArt) {
    heroArt.innerHTML = `
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;">
        <defs>
          <radialGradient id="glow" cx="72%" cy="18%" r="55%">
            <stop offset="0%" stop-color="#d8bc8b" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#d8bc8b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#glow)"/>
        <g opacity="0.55" stroke="#a9814a" stroke-width="1" fill="none">
          <path d="M980 120 C 1120 220, 1180 380, 1120 560 C 1070 700, 950 800, 800 830"/>
          <ellipse cx="1080" cy="330" rx="160" ry="210"/>
          <circle cx="1080" cy="330" r="4" fill="#d8bc8b" stroke="none"/>
        </g>
        <g opacity="0.28" stroke="#8f6c3a" stroke-width="1" fill="none">
          <path d="M1160 60 Q 1300 180 1260 360"/>
          <path d="M760 780 Q 950 860 1180 800"/>
        </g>
      </svg>`;
  }

  /* ---------- Portfolio filter ---------- */
  const filterBar = document.getElementById('filterBar');
  const looksGrid = document.getElementById('looksGrid');
  if (filterBar && looksGrid) {
    const cards = looksGrid.querySelectorAll('.look-card');
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  }

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      let valid = true;

      [name, email, message].forEach(field => {
        field.style.borderBottomColor = '';
      });

      if (!name.value.trim()) { name.style.borderBottomColor = '#b5493f'; valid = false; }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailPattern.test(email.value.trim())) {
        email.style.borderBottomColor = '#b5493f'; valid = false;
      }
      if (!message.value.trim()) { message.style.borderBottomColor = '#b5493f'; valid = false; }

      if (!valid) {
        if (success) success.classList.remove('is-visible');
        return;
      }

      // No backend wired up yet — confirm receipt in the UI.
      if (success) success.classList.add('is-visible');
      form.reset();
    });
  }

});
