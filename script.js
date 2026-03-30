/* ══════════════════════════════════════════════════════
   MD_TRONICS — Main JavaScript
   Version: 1.0
══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── DOM Ready ──────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initScrollReveal();
    initProductFilter();
    initCounterAnimation();
    initSmoothScroll();
    initActiveNavLinks();
  });

  /* ─────────────────────────────────────────────────
     1. STICKY NAVBAR — adds .scrolled class on scroll
  ───────────────────────────────────────────────── */
  function initNavbar() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;

    function onScroll() {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load

    // Close mobile menu on nav link click
    const navLinks = document.querySelectorAll('.nav-link');
    const navCollapse = document.getElementById('navMenu');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapse && navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }

  /* ─────────────────────────────────────────────────
     2. SCROLL REVEAL — IntersectionObserver for .reveal
  ───────────────────────────────────────────────── */
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach(function (el, i) {
      // Stagger delay based on position within parent
      const siblings = el.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach(function (sib, j) { if (sib === el) delay = j; });
      el.style.transitionDelay = Math.min(delay * 0.08, 0.4) + 's';
      observer.observe(el);
    });
  }

  /* ─────────────────────────────────────────────────
     3. PRODUCT FILTER TABS
  ───────────────────────────────────────────────── */
  function initProductFilter() {
    const tabs = document.querySelectorAll('.tab-btn');
    const items = document.querySelectorAll('.product-item');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter');

        // Update active tab
        tabs.forEach(function (t) { t.classList.remove('active'); });
        this.classList.add('active');

        // Filter products with animation
        items.forEach(function (item) {
          const cat = item.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            item.classList.remove('hidden');
            item.style.opacity = '0';
            item.style.transform = 'translateY(16px)';
            // Small stagger
            setTimeout(function () {
              item.style.transition = 'opacity .4s ease, transform .4s ease';
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            }, 60);
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ─────────────────────────────────────────────────
     4. COUNTER ANIMATION — hero stats
  ───────────────────────────────────────────────── */
  function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-num');
    if (!counters.length) return;

    let triggered = false;

    function animateCounters() {
      counters.forEach(function (counter) {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 1600;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.round(eased * target);
          if (progress < 1) requestAnimationFrame(update);
          else counter.textContent = target;
        }
        requestAnimationFrame(update);
      });
      triggered = true;
    }

    const statsBar = document.querySelector('.stats-bar');
    if (!statsBar) { animateCounters(); return; }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !triggered) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statsBar);
  }

  /* ─────────────────────────────────────────────────
     5. SMOOTH SCROLL — for all anchor hrefs
  ───────────────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ─────────────────────────────────────────────────
     6. ACTIVE NAV LINK — highlight on scroll
  ───────────────────────────────────────────────── */
  function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    function updateActive() {
      let current = '';
      sections.forEach(function (section) {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = '#' + section.getAttribute('id');
        }
      });
      navLinks.forEach(function (link) {
        link.classList.remove('active-nav');
        if (link.getAttribute('href') === current) {
          link.classList.add('active-nav');
        }
      });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  /* ─────────────────────────────────────────────────
     7. FOOTER FILTER HELPER (exposed globally)
  ───────────────────────────────────────────────── */
  window.filterProduct = function (category) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(function (tab) {
      if (tab.getAttribute('data-filter') === category) {
        tab.click();
      }
    });
  };

})();