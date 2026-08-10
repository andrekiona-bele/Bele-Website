(function () {
  const header = document.querySelector('[data-site-header]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  const cookieDismiss = document.querySelector('[data-cookie-dismiss]');
  const cookieBanner = document.querySelector('[data-cookie-banner]');
  const mobileNavLinks = mobileNav ? mobileNav.querySelectorAll('a') : [];
  const cookieConsentKey = 'bele_cookie_consent_accepted';

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mobileNav.classList.remove('is-open');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (cookieBanner) {
    try {
      if (window.localStorage.getItem(cookieConsentKey) === 'accepted') {
        cookieBanner.classList.add('is-hidden');
      }
    } catch (error) {
      // Ignore storage access issues and fall back to session-only dismissal.
    }
  }

  if (cookieDismiss && cookieBanner) {
    cookieDismiss.addEventListener('click', function () {
      cookieBanner.classList.add('is-hidden');
      try {
        window.localStorage.setItem(cookieConsentKey, 'accepted');
      } catch (error) {
        // Ignore storage access issues and still hide the banner for this page.
      }
    });
  }

  const contactTabs = document.querySelector('[data-contact-tabs]');
  if (contactTabs) {
    const tabButtons = contactTabs.querySelectorAll('[data-contact-tab]');
    const panels = document.querySelectorAll('[data-contact-panel]');

    tabButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const target = button.getAttribute('data-contact-tab');

        tabButtons.forEach(function (btn) {
          btn.classList.toggle('is-active', btn === button);
        });
        panels.forEach(function (panel) {
          panel.classList.toggle('is-active', panel.getAttribute('data-contact-panel') === target);
        });
      });
    });
  }

  function syncHeaderState() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
  }

  syncHeaderState();
  window.addEventListener('scroll', syncHeaderState, { passive: true });
})();