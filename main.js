/**
 * Afya Congo — Shared JavaScript
 * Mobile nav, smooth scroll, form validation, counters, FAQ, checklist
 */

(function () {
  'use strict';

  /* ============================================================
     MOBILE NAV TOGGLE
     ============================================================ */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close when a nav link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ============================================================
     ACTIVE NAV LINK HIGHLIGHTING
     ============================================================ */
  (function highlightActiveNav() {
    const currentPath = window.location.pathname;
    const filename = currentPath.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-links a').forEach(function (link) {
      const href = link.getAttribute('href');
      if (!href) return;
      const linkFile = href.split('/').pop();

      if (
        linkFile === filename ||
        (filename === '' && (linkFile === 'index.html' || linkFile === ''))
      ) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  })();

  /* ============================================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ============================================================
     FORM VALIDATION HELPERS
     ============================================================ */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function getField(form, name) {
    return form.querySelector('[name="' + name + '"], #' + name);
  }

  function showFieldError(field, message) {
    field.classList.add('error');
    let errEl = field.parentElement.querySelector('.field-error');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'field-error';
      errEl.setAttribute('role', 'alert');
      field.parentElement.appendChild(errEl);
    }
    errEl.textContent = message;
  }

  function clearFieldError(field) {
    field.classList.remove('error');
    const errEl = field.parentElement ? field.parentElement.querySelector('.field-error') : null;
    if (errEl) errEl.textContent = '';
  }

  function clearAllErrors(form) {
    form.querySelectorAll('.error').forEach(function (el) { el.classList.remove('error'); });
    form.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
  }

  function showFormSuccess(form, message) {
    let successEl = form.querySelector('.form-success');
    if (!successEl) {
      successEl = document.createElement('div');
      successEl.className = 'form-success';
      successEl.setAttribute('role', 'status');
      form.appendChild(successEl);
    }
    successEl.textContent = message || '\u2713 Thank you! Your submission was received.';
    successEl.style.display = 'block';
    successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function requireField(form, name, label, errors) {
    const field = getField(form, name);
    if (!field) return;
    if (!field.value.trim()) {
      showFieldError(field, label + ' is required.');
      errors.push(name);
    } else {
      clearFieldError(field);
    }
  }

  /* ============================================================
     NEWSLETTER FORM (#newsletter-form)
     ============================================================ */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors(newsletterForm);

      const emailField = newsletterForm.querySelector('[type="email"], [name="email"], #nl-email');
      let valid = true;

      if (!emailField) return;

      if (!emailField.value.trim()) {
        showFieldError(emailField, 'Email address is required.');
        valid = false;
      } else if (!isValidEmail(emailField.value)) {
        showFieldError(emailField, 'Please enter a valid email address.');
        valid = false;
      } else {
        clearFieldError(emailField);
      }

      if (valid) {
        showFormSuccess(newsletterForm, "\u2713 You've subscribed! Thank you for joining us.");
        newsletterForm.reset();
      }
    });
  }

  /* ============================================================
     CONTACT FORM (#contact-form)
     ============================================================ */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors(contactForm);

      const errors = [];

      requireField(contactForm, 'name', 'Name', errors);
      requireField(contactForm, 'subject', 'Subject', errors);
      requireField(contactForm, 'message', 'Message', errors);

      // Email validation
      const emailField = getField(contactForm, 'email');
      if (emailField) {
        if (!emailField.value.trim()) {
          showFieldError(emailField, 'Email address is required.');
          errors.push('email');
        } else if (!isValidEmail(emailField.value)) {
          showFieldError(emailField, 'Please enter a valid email address.');
          errors.push('email');
        } else {
          clearFieldError(emailField);
        }
      }

      if (errors.length === 0) {
        showFormSuccess(contactForm, "\u2713 Message sent! We'll reply within three business days.");
        contactForm.reset();
      }
    });
  }

  /* ============================================================
     VOLUNTEER FORM (#volunteer-form)
     ============================================================ */
  const volunteerForm = document.getElementById('volunteer-form');
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors(volunteerForm);

      const errors = [];

      requireField(volunteerForm, 'name', 'Full name', errors);
      requireField(volunteerForm, 'country', 'Country', errors);
      requireField(volunteerForm, 'help', 'How you want to help', errors);

      // Email validation
      const emailField = getField(volunteerForm, 'email');
      if (emailField) {
        if (!emailField.value.trim()) {
          showFieldError(emailField, 'Email address is required.');
          errors.push('email');
        } else if (!isValidEmail(emailField.value)) {
          showFieldError(emailField, 'Please enter a valid email address.');
          errors.push('email');
        } else {
          clearFieldError(emailField);
        }
      }

      if (errors.length === 0) {
        showFormSuccess(volunteerForm, "\u2713 Thank you for volunteering! We'll be in touch soon.");
        volunteerForm.reset();
      }
    });
  }

  /* ============================================================
     FIND CARE SEARCH FORM (#search-form)
     ============================================================ */
  const searchForm = document.getElementById('search-form');
  const resultsSection = document.getElementById('results-section');

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors(searchForm);

      const provinceField = searchForm.querySelector('[name="province"], #province');
      const careTypeField = searchForm.querySelector('[name="care-type"], #care-type');
      const directoryCards = resultsSection ? Array.from(resultsSection.querySelectorAll('.directory-card')) : [];
      const noResults = resultsSection ? resultsSection.querySelector('#no-results') : null;
      let valid = true;

      if (!provinceField || !provinceField.value.trim()) {
        if (provinceField) showFieldError(provinceField, 'Please select a province.');
        valid = false;
      } else {
        if (provinceField) clearFieldError(provinceField);
      }

      if (valid && resultsSection) {
        let visibleCount = 0;
        directoryCards.forEach(function (card) {
          const matchesProvince = card.dataset.province === provinceField.value;
          const services = (card.dataset.services || '').split(',').map(function (service) {
            return service.trim();
          });
          const matchesCareType = !careTypeField || !careTypeField.value ||
            services.includes(careTypeField.value);
          const matches = matchesProvince && matchesCareType;
          card.hidden = !matches;
          if (matches) visibleCount += 1;
        });

        if (noResults) {
          noResults.hidden = visibleCount > 0;
          noResults.textContent = 'No sample facilities match those filters. Ask your local health center for nearby services.';
        }

        // Fade-in results
        resultsSection.style.display = 'block';
        resultsSection.style.opacity = '0';
        resultsSection.style.transition = 'opacity 0.5s ease';
        // Force reflow
        resultsSection.offsetHeight;
        resultsSection.style.opacity = '1';
        resultsSection.classList.add('visible');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ============================================================
     IMPACT COUNTER ANIMATION
     ============================================================ */
  function animateCounter(el, target, duration) {
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  const impactCounter = document.querySelector('.impact-counter');
  if (impactCounter && typeof IntersectionObserver !== 'undefined') {
    let animated = false;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !animated) {
          animated = true;
          document.querySelectorAll('.impact-number[data-target], .impact-stat__number[data-target]').forEach(function (numEl) {
            const target = parseInt(numEl.getAttribute('data-target'), 10);
            if (!isNaN(target)) {
              animateCounter(numEl, target, 2000);
            }
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(impactCounter);
  }

  /* ============================================================
     FAQ ACCORDION
     ============================================================ */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.setAttribute('aria-expanded', 'false');
    const answer = document.getElementById(btn.getAttribute('aria-controls'));
    if (answer) answer.setAttribute('aria-hidden', 'true');

    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;

      const isOpen = item.classList.contains('open');

      // Close all open items (single-open accordion)
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        const q = openItem.querySelector('.faq-question');
        if (q) {
          q.setAttribute('aria-expanded', 'false');
          const openAnswer = document.getElementById(q.getAttribute('aria-controls'));
          if (openAnswer) openAnswer.setAttribute('aria-hidden', 'true');
        }
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        const answer = document.getElementById(btn.getAttribute('aria-controls'));
        if (answer) answer.setAttribute('aria-hidden', 'false');
      }
    });
  });

  /* ============================================================
     CHECKLIST ITEMS — toggle .checked on click/tap
     ============================================================ */
  document.querySelectorAll('.checklist li').forEach(function (item) {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'checkbox');
    item.setAttribute('aria-checked', 'false');

    function toggle() {
      item.classList.toggle('checked');
      item.setAttribute('aria-checked', String(item.classList.contains('checked')));
    }

    item.addEventListener('click', toggle);

    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

})();
