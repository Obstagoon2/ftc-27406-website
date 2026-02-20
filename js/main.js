/**
 * FTC Team 27406 – Shared scripts
 * Navigation, stat counters, mobile menu, analytics placeholder
 */

(function () {
  'use strict';

  // ----- Mobile nav toggle -----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', navLinks.classList.contains('is-open'));
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ----- Animated stat counters (when in viewport) -----
  function animateValue(el, end, duration) {
    const start = 0;
    const startTime = performance.now();
    const isDecimal = String(end).includes('.');
    const decimals = isDecimal ? (String(end).split('.')[1] || '').length : 0;

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * easeOut;
      el.textContent = decimals ? current.toFixed(decimals) : Math.round(current);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function initStatCounters() {
    const counters = document.querySelectorAll('[data-stat-value]');
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const value = parseFloat(el.getAttribute('data-stat-value'), 10);
          if (isNaN(value) || el.dataset.animated === 'true') return;
          el.dataset.animated = 'true';
          animateValue(el, value, 1500);
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -50px 0px' }
    );

    counters.forEach(function (c) {
      observer.observe(c);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStatCounters);
  } else {
    initStatCounters();
  }

  // ----- Set current page in nav -----
  function setCurrentNav() {
    const path = window.location.pathname.replace(/^\//, '') || 'index.html';
    const file = path.endsWith('/') ? 'index.html' : path.split('/').pop();
    document.querySelectorAll('.nav-links a[href]').forEach(function (a) {
      const href = a.getAttribute('href') || '';
      const linkFile = href.replace(/^\//, '').split('/').pop() || 'index.html';
      a.removeAttribute('aria-current');
      if (linkFile === file || (file === '' && linkFile === 'index.html')) {
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  setCurrentNav();

  // ----- Analytics placeholder -----
  window.ftc27406Analytics = window.ftc27406Analytics || {};
})();
