/**
 * Optional marketing hero (data-lsw-ref-hero) + installed full-bleed hero (data-lsw-installed-hero)
 * + IntersectionObserver scroll-reveal for lower sections.
 */
(function () {
  var REDUCE = '(prefers-reduced-motion: reduce)';

  function prefersReducedMotion() {
    try {
      return window.matchMedia(REDUCE).matches;
    } catch (e) {
      return false;
    }
  }

  function revealHero() {
    document.querySelectorAll('[data-lsw-ref-hero]').forEach(function (el) {
      el.classList.remove('is-in');
      void el.offsetWidth;
      requestAnimationFrame(function () {
        el.classList.add('is-in');
      });
    });
  }

  function initInstalledHeroReveal() {
    document.querySelectorAll('[data-lsw-installed-hero]').forEach(function (el) {
      el.classList.remove('is-in');
      void el.offsetWidth;

      if (prefersReducedMotion()) {
        el.classList.add('is-in');
        return;
      }

      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              requestAnimationFrame(function () {
                el.classList.add('is-in');
              });
              io.disconnect();
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );

      io.observe(el);
    });
  }

  function initScrollReveal() {
    document.querySelectorAll('[data-lsw-scroll-reveal]').forEach(function (section) {
      section.classList.remove('is-in');
      void section.offsetWidth;

      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              section.classList.add('is-in');
              io.disconnect();
            }
          });
        },
        { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }
      );

      io.observe(section);
    });
  }

  function boot() {
    revealHero();
    initInstalledHeroReveal();

    if (prefersReducedMotion()) {
      document.querySelectorAll('[data-lsw-scroll-reveal]').forEach(function (s) {
        s.classList.add('is-in');
      });
    } else {
      initScrollReveal();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  document.addEventListener('shopify:section:load', boot);
  document.addEventListener('shopify:section:select', function () {
    revealHero();
    initInstalledHeroReveal();
  });
})();
