/* ===========================
   HONDURAS 504 – JAVASCRIPT
   =========================== */

'use strict';

// ─── Sticky Navigation ───────────────────────────────────────────────────────
(function initStickyNav() {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

// ─── Mobile Menu Toggle ───────────────────────────────────────────────────────
(function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  menu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', close);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      close();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();

// ─── Active Nav Link on Scroll ────────────────────────────────────────────────
(function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__link');

  const setActive = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.id;
    });
    links.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  };

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();

// ─── Menu Tabs ────────────────────────────────────────────────────────────────
(function initMenuTabs() {
  const tabButtons = document.querySelectorAll('.menu__tab');
  const panels     = document.querySelectorAll('.menu__panel');
  if (!tabButtons.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      // Update active tab
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show corresponding panel with fade
      panels.forEach(panel => {
        if (panel.id === `tab-${target}`) {
          panel.style.opacity = '0';
          panel.classList.add('active');
          requestAnimationFrame(() => {
            panel.style.transition = 'opacity 0.3s ease';
            panel.style.opacity = '1';
          });
        } else {
          panel.classList.remove('active');
          panel.style.opacity = '';
        }
      });
    });
  });
})();

// ─── Scroll Reveal Animations ─────────────────────────────────────────────────
(function initScrollReveal() {
  const targets = [
    '.about__grid',
    '.about__feature',
    '.menu__card',
    '.why__card',
    '.gallery__item',
    '.contact__detail',
    '.contact__map-wrap',
    '.section__eyebrow',
    '.section__title',
    '.menu__intro',
    '.contact__tagline',
  ];

  const elements = document.querySelectorAll(targets.join(','));
  elements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children if multiple siblings are entering together
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * (entry.target.dataset.revealIndex || 0));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  // Assign stagger indices to siblings in same parent
  const groups = {};
  elements.forEach(el => {
    const key = el.parentElement;
    if (!groups.has) {
      // Simple approach: stagger by DOM order within parent
    }
    const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains(el.classList[0]));
    const idx = siblings.indexOf(el);
    el.dataset.revealIndex = idx;
    observer.observe(el);
  });
})();

// ─── Smooth Scroll for all anchor links ───────────────────────────────────────
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // header height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

// ─── Gallery hover effect ─────────────────────────────────────────────────────
(function initGallery() {
  const items = document.querySelectorAll('.gallery__item');
  items.forEach(item => {
    item.addEventListener('mouseenter', () => {
      items.forEach(other => {
        if (other !== item) other.style.opacity = '0.7';
      });
    });
    item.addEventListener('mouseleave', () => {
      items.forEach(other => (other.style.opacity = ''));
    });
  });
})();

// ─── Footer year auto-update ──────────────────────────────────────────────────
(function updateFooterYear() {
  const el = document.querySelector('.footer__bottom p');
  if (el) {
    el.innerHTML = el.innerHTML.replace(/2025/, new Date().getFullYear());
  }
})();
