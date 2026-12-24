/* ==========================================================================
   Rohan BM — Cosmic Purple Portfolio Interactivity
   Starfield canvas, typewriter effect, SPA hash navigation, project filter
   ========================================================================== */

(() => {
  'use strict';

  const VALID_ROUTES = ['home', 'about', 'projects', 'resume'];

  // --- Dynamic Year ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // --- Sticky Glass Navbar ---
  const navbar = document.getElementById('navbar');
  function updateNavbarScroll() {
    if (navbar) navbar.classList.toggle('is-scrolled', window.scrollY > 18);
  }
  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  // --- Mobile Menu ---
  const menuToggle = document.getElementById('menuToggle');
  const navLinksEl = document.getElementById('navLinks');
  function closeMobileMenu() {
    if (!menuToggle || !navLinksEl) return;
    navLinksEl.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  if (menuToggle && navLinksEl) {
    menuToggle.addEventListener('click', () => {
      const open = navLinksEl.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // --- Hash Route View Switching ---
  const views = document.querySelectorAll('.page-view');
  const navItems = document.querySelectorAll('.nav-link[data-route]');

  function getRouteFromHash() {
    const raw = (window.location.hash || '#home').replace(/^#/, '').toLowerCase();
    return VALID_ROUTES.includes(raw) ? raw : 'home';
  }

  function setRoute(route, pushHash = false) {
    const target = VALID_ROUTES.includes(route) ? route : 'home';
    views.forEach((v) => {
      const active = v.dataset.view === target;
      v.classList.toggle('is-active', active);
    });
    navItems.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.route === target);
    });
    if (pushHash && window.location.hash !== `#${target}`) {
      history.pushState(null, '', `#${target}`);
    }
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const route = el.dataset.route;
      if (!route) return;
      e.preventDefault();
      setRoute(route, true);
    });
  });

  window.addEventListener('hashchange', () => setRoute(getRouteFromHash(), false));
  setRoute(getRouteFromHash(), false);

  // --- Typewriter Effect ---
  const twEl = document.getElementById('typewriterText');
  const phrases = [
    'AI Enthusiast',
    'Student @ Newton School of Technology',
    'Competitive Coder',
    'HTML Game & Web Builder',
  ];
  if (twEl) {
    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;

    function tick() {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx += 1;
        twEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1750);
          return;
        }
        setTimeout(tick, 58 + Math.random() * 28);
      } else {
        cIdx -= 1;
        twEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 32);
      }
    }
    tick();
  }

  // --- Project Filter ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const show = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // --- Twinkling Cosmic Starfield Canvas ---
  const canvas = document.getElementById('starfield');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.floor((width * height) / 8500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.016 + 0.004,
        phase: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.09,
        tint: Math.random() < 0.24 ? '216, 180, 254' : '248, 245, 255',
      }));
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = prefersReduced
          ? s.alpha
          : Math.max(0.12, Math.min(0.95, s.alpha + Math.sin(t * s.speed + s.phase) * 0.28));
        ctx.fillStyle = `rgba(${s.tint}, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (!prefersReduced) {
          s.y += s.drift;
          if (s.y < -4) s.y = height + 4;
          if (s.y > height + 4) s.y = -4;
        }
      }
      if (!prefersReduced) {
        requestAnimationFrame(drawFrame);
      }
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    if (prefersReduced) {
      drawFrame(0);
    } else {
      requestAnimationFrame(drawFrame);
    }
  }
})();
