/**
 * ============================================================
 * KKY CEYLON SPICES PVT LTD — script.js
 * Author  : KKY Ceylon Spices Web Team
 * Version : 1.0
 * Depends : Font Awesome 6.5 (CDN), style.css
 * ============================================================
 *
 * TABLE OF CONTENTS
 *  1.  Scroll Reveal Animation
 *  2.  Back to Top Button
 *  3.  Sticky Nav Shadow
 *  4.  Active Nav Link on Scroll
 *  5.  Hamburger / Mobile Menu
 *  6.  Packaging Tabs
 *  7.  Gallery Filter
 *  8.  Inquiry Form Validation & Submission
 *  9.  Smooth Anchor Scroll (offset for sticky nav)
 * 10.  Notification Toast Helper
 * ============================================================
 */

'use strict';

/* ============================================================
   1. SCROLL REVEAL ANIMATION
   Adds the class "in" to any element with class "reveal"
   once it enters the viewport.
   ============================================================ */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  if (!elements.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, index) {
        if (entry.isIntersecting) {
          /* Stagger each element slightly so they cascade in */
          setTimeout(function () {
            entry.target.classList.add('in');
          }, index * 70);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach(function (el) { observer.observe(el); });
})();


/* ============================================================
   2. BACK TO TOP BUTTON
   Shows the button after scrolling 400 px; scrolls to top
   on click.
   ============================================================ */
(function initBackToTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;

  window.addEventListener(
    'scroll',
    function () {
      btn.classList.toggle('show', window.scrollY > 400);
    },
    { passive: true }
  );

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ============================================================
   3. STICKY NAV SHADOW
   Adds an elevated shadow to the nav when the user has
   scrolled away from the very top of the page.
   ============================================================ */
(function initNavShadow() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener(
    'scroll',
    function () {
      if (window.scrollY > 10) {
        nav.style.boxShadow = '0 4px 30px rgba(28,15,4,0.14)';
      } else {
        nav.style.boxShadow = '0 2px 20px rgba(28,15,4,0.07)';
      }
    },
    { passive: true }
  );
})();


/* ============================================================
   4. ACTIVE NAV LINK ON SCROLL
   Highlights the nav link whose corresponding section is
   currently in view.
   ============================================================ */
(function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener(
    'scroll',
    function () {
      let current = '';

      sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 130) {
          current = section.id;
        }
      });

      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    },
    { passive: true }
  );
})();


/* ============================================================
   5. HAMBURGER / MOBILE MENU
   Toggles the mobile slide-down menu and animates the
   hamburger icon into an × on small screens.
   ============================================================ */
(function initMobileMenu() {
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    /* Accessibility: communicate expanded state */
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  /* Close mobile menu when a link inside it is clicked */
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
})();


/* ============================================================
   6. PACKAGING TABS
   Switches the visible packaging content panel when a
   tab button is clicked.
   ============================================================ */
(function initPackagingTabs() {
  const tabs = document.querySelectorAll('.pkg-tab');
  if (!tabs.length) return;

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      /* Deactivate all tabs and content panels */
      document.querySelectorAll('.pkg-tab').forEach(function (b) {
        b.classList.remove('active');
      });
      document.querySelectorAll('.pkg-content').forEach(function (c) {
        c.classList.remove('active');
      });

      /* Activate the clicked tab and its matching content panel */
      btn.classList.add('active');
      const targetPanel = document.getElementById('tab-' + btn.dataset.tab);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });
})();


/* ============================================================
   7. GALLERY FILTER
   Shows / hides gallery items based on the selected
   category filter button.
   ============================================================ */
(function initGalleryFilter() {
  const filterBtns  = document.querySelectorAll('.gal-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!filterBtns.length || !galleryItems.length) return;

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      /* Update active button state */
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      const selectedCategory = btn.dataset.cat;

      galleryItems.forEach(function (item) {
        const matchesCategory =
          selectedCategory === 'all' || item.dataset.cat === selectedCategory;

        item.style.opacity        = matchesCategory ? '1' : '0.18';
        item.style.pointerEvents  = matchesCategory ? 'auto' : 'none';
        item.style.transform      = matchesCategory ? 'scale(1)' : 'scale(0.97)';
        item.style.transition     = 'opacity 0.35s, transform 0.35s, pointer-events 0s';
      });
    });
  });
})();


/* ============================================================
   8. INQUIRY FORM VALIDATION & SUBMISSION
   Validates required fields, shows inline errors, simulates
   an async submission, and displays a success message.
   Replace the simulated setTimeout with a real fetch() call
   to your backend API or a service like Formspree.
   ============================================================ */
(function initInquiryForm() {
  const submitBtn  = document.getElementById('submitBtn');
  const formGrid   = document.getElementById('inquiryForm');
  const successMsg = document.getElementById('formSuccess');

  if (!submitBtn || !formGrid) return;

  /* ── Field validation rules ── */
  const REQUIRED_FIELDS = [
    { selector: 'input[placeholder="John Smith"]',          label: 'Full Name'       },
    { selector: 'input[placeholder="Your Company Ltd"]',    label: 'Company Name'    },
    { selector: 'input[placeholder="United Kingdom"]',      label: 'Country'         },
    { selector: 'input[type="email"]',                      label: 'Email Address'   },
    { selector: 'select',                                   label: 'Product Required', index: 0 },
  ];

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function clearErrors() {
    formGrid.querySelectorAll('.field-error').forEach(function (el) {
      el.remove();
    });
    formGrid.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.style.borderColor = '';
    });
  }

  function showFieldError(field, message) {
    field.style.borderColor = '#c62828';
    /* Only add error message if one isn't already present */
    if (!field.nextElementSibling || !field.nextElementSibling.classList.contains('field-error')) {
      const err = document.createElement('span');
      err.className   = 'field-error';
      err.textContent = message;
      err.style.cssText =
        'display:block;font-size:0.72rem;color:#c62828;margin-top:0.25rem;font-weight:500;';
      field.insertAdjacentElement('afterend', err);
    }
  }

  function validate() {
    clearErrors();
    let valid = true;

    /* Check required text / select fields */
    REQUIRED_FIELDS.forEach(function (rule) {
      const fields = formGrid.querySelectorAll(rule.selector);
      const field  = rule.index !== undefined ? fields[rule.index] : fields[0];
      if (!field) return;

      if (!field.value || field.value.trim() === '') {
        showFieldError(field, rule.label + ' is required.');
        valid = false;
      }
    });

    /* Email format check */
    const emailField = formGrid.querySelector('input[type="email"]');
    if (emailField && emailField.value && !validateEmail(emailField.value)) {
      showFieldError(emailField, 'Please enter a valid email address.');
      valid = false;
    }

    return valid;
  }

  submitBtn.addEventListener('click', function (event) {
    event.preventDefault();

    if (!validate()) {
      /* Scroll to first error */
      const firstError = formGrid.querySelector('.field-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    /* ── Simulated async submission ── */
    /* TODO: Replace this block with a real fetch() POST to your endpoint:
       fetch('https://your-backend.com/api/enquiry', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(formData)
       })
    */

    submitBtn.innerHTML  = '<i class="fas fa-spinner fa-spin"></i> &nbsp; Sending...';
    submitBtn.disabled   = true;
    submitBtn.style.opacity = '0.75';

    setTimeout(function () {
      submitBtn.style.display = 'none';
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast('Enquiry sent! We will respond within 24 hours.', 'success');
    }, 1600);
  });
})();


/* ============================================================
   9. SMOOTH ANCHOR SCROLL (OFFSET FOR STICKY NAV)
   Intercepts clicks on all internal anchor links (#...)
   and scrolls to the target with a 90 px offset so the
   section heading is not hidden behind the sticky nav bar.
   ============================================================ */
(function initSmoothScroll() {
  const NAV_HEIGHT = 90; /* px — adjust if nav height changes */

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      const href = anchor.getAttribute('href');
      if (href === '#') return;               /* plain # = scroll to top handled elsewhere */

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();


/* ============================================================
   10. NOTIFICATION TOAST HELPER
   Displays a brief auto-dismissing notification banner.
   Usage: showToast('Your message here', 'success' | 'error' | 'info')
   ============================================================ */
function showToast(message, type) {
  type = type || 'info';

  const colours = {
    success : { bg: '#1b5e20', border: '#4caf50' },
    error   : { bg: '#7f0000', border: '#f44336' },
    info    : { bg: '#1c0f04', border: '#C9962A'  },
  };
  const style = colours[type] || colours.info;

  /* Remove any existing toast */
  const existing = document.getElementById('kky-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id    = 'kky-toast';
  toast.textContent = message;

  Object.assign(toast.style, {
    position      : 'fixed',
    bottom        : '7rem',
    left          : '50%',
    transform     : 'translateX(-50%) translateY(20px)',
    background    : style.bg,
    color         : '#fff',
    border        : '1px solid ' + style.border,
    padding       : '0.85rem 2rem',
    borderRadius  : '4px',
    fontSize      : '0.88rem',
    fontWeight    : '500',
    fontFamily    : "'DM Sans', sans-serif",
    boxShadow     : '0 8px 30px rgba(0,0,0,0.3)',
    zIndex        : '9999',
    opacity       : '0',
    transition    : 'opacity 0.4s, transform 0.4s',
    pointerEvents : 'none',
    whiteSpace    : 'nowrap',
  });

  document.body.appendChild(toast);

  /* Animate in */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      toast.style.opacity   = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
  });

  /* Auto-dismiss after 4 seconds */
  setTimeout(function () {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(function () { toast.remove(); }, 450);
  }, 4000);
}
