(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var REVEAL_SELECTORS = [
    '.page-hero__inner > *',
    '.section-copy-row',
    '.section-copy',
    '.manifesto-strip__copy',
    '.manifesto-strip__text',
    '.partner-band__copy',
    '.partner-band__media',
    '.about-media',
    '.service-card',
    '.sector-card',
    '.product-card',
    '.pricing-card',
    '.signal-card',
    '.process-grid article',
    '.contact-info-card',
    '.form-card',
    '.hosting-band',
    '.home-cta__panel',
    '.home-cta__action-card',
    '.metrics-band > div',
    '.sectors-teaser__chips a',
    '.cta-band__inner'
  ];

  var GROUP_SELECTORS = [
    '.service-grid', '.sector-grid', '.product-grid', '.pricing-grid',
    '.process-grid', '.metrics-band', '.sectors-teaser__chips',
    '.contact-info-row', '.contact-grid'
  ];

  function setupReveal() {
    if (reduceMotion) {
      return;
    }

    var seen = new Set();
    var targets = [];

    REVEAL_SELECTORS.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (el) {
        if (seen.has(el) || el.hasAttribute('data-contact-panel')) {
          return;
        }
        seen.add(el);
        targets.push(el);
      });
    });

    if (!targets.length) {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      return;
    }

    GROUP_SELECTORS.forEach(function (groupSelector) {
      document.querySelectorAll(groupSelector).forEach(function (group) {
        Array.prototype.forEach.call(group.children, function (child, index) {
          if (seen.has(child)) {
            child.style.setProperty('--reveal-delay', Math.min(index, 6) * 90 + 'ms');
          }
        });
      });
    });

    targets.forEach(function (el) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });
  }

  function animateCount(el, target, suffix) {
    var duration = 1100;
    var start = null;

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function step(timestamp) {
      if (start === null) {
        start = timestamp;
      }
      var progress = Math.min((timestamp - start) / duration, 1);
      var value = Math.round(easeOutExpo(progress) * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }

    window.requestAnimationFrame(step);
  }

  function setupCounters() {
    var stats = document.querySelectorAll('.metrics-band strong');
    if (!stats.length) {
      return;
    }

    var pending = [];
    stats.forEach(function (el) {
      var match = /^(\d+)(.*)$/.exec(el.textContent.trim());
      if (!match) {
        return;
      }
      var target = parseInt(match[1], 10);
      var suffix = match[2];
      if (reduceMotion) {
        return;
      }
      el.dataset.countTarget = String(target);
      el.dataset.countSuffix = suffix;
      el.textContent = '0' + suffix;
      pending.push(el);
    });

    if (!pending.length || !('IntersectionObserver' in window)) {
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            animateCount(el, parseInt(el.dataset.countTarget, 10), el.dataset.countSuffix);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );

    pending.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupReveal();
    setupCounters();
  });
})();
