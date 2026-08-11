/**
 * InAmigos Foundation — Campaign Landing Page
 * Interactions: navigation, scroll reveals, counters, form validation
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky Navbar ---------- */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link, .nav__cta');

  function handleScroll() {
    if (window.scrollY > 60) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- Mobile Navigation ---------- */
  function closeNav() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openNav() {
    navToggle.setAttribute('aria-expanded', 'true');
    navMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  navToggle.addEventListener('click', function () {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      closeNav();
      navToggle.focus();
    }
  });

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#' || targetId === '#donation-link') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- Donation Placeholder Notice ---------- */
  const donateBtn = document.getElementById('donate-btn');
  if (donateBtn) {
    donateBtn.addEventListener('click', function (e) {
      if (this.getAttribute('href') === '#donation-link') {
        e.preventDefault();
        alert('Donation link placeholder — replace with the official InAmigos Foundation donation URL before publication.');
      }
    });
  }

  /* ---------- Intersection Observer — Reveal Animations ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });

    /* Hero elements animate immediately on load */
    document.querySelectorAll('.hero .reveal').forEach(function (el) {
      requestAnimationFrame(function () {
        el.classList.add('is-visible');
      });
    });
  }

  /* ---------- Animated Counters ---------- */
  function formatIndianNumber(num) {
    return num.toLocaleString('en-IN');
  }

  function animateCounter(el, target, prefix, suffix, format) {
    if (prefersReducedMotion) {
      if (format === 'indian') {
        el.textContent = prefix + formatIndianNumber(target);
      } else {
        el.textContent = prefix + target.toLocaleString('en-US') + suffix;
      }
      return;
    }

    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      if (format === 'indian') {
        el.textContent = prefix + formatIndianNumber(current);
      } else {
        el.textContent = prefix + current.toLocaleString('en-US') + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  const counterElements = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          counterElements.forEach(function (el) {
            const target = parseInt(el.dataset.count, 10);
            const prefix = el.dataset.prefix || '';
            const suffix = el.dataset.suffix || '';
            const format = el.dataset.format || '';
            animateCounter(el, target, prefix, suffix, format);
          });
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const impactSection = document.getElementById('impact');
  if (impactSection) {
    counterObserver.observe(impactSection);
  }

  /* ---------- Progress Bar Animation ---------- */
  const progressFill = document.querySelector('.progress-bar__fill');

  if (progressFill) {
    const progressObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const value = progressFill.dataset.progress || '0';
            if (prefersReducedMotion) {
              progressFill.style.width = value + '%';
            } else {
              requestAnimationFrame(function () {
                progressFill.style.width = value + '%';
              });
            }
            progressObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    progressObserver.observe(progressFill.closest('.progress-block'));
  }

  /* ---------- Social Share Buttons ---------- */
  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(document.title);

  document.querySelectorAll('.share-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const platform = this.dataset.share;

      switch (platform) {
        case 'twitter':
          window.open(
            'https://twitter.com/intent/tweet?url=' + pageUrl + '&text=' + pageTitle,
            '_blank',
            'noopener,noreferrer,width=600,height=400'
          );
          break;
        case 'facebook':
          window.open(
            'https://www.facebook.com/sharer/sharer.php?u=' + pageUrl,
            '_blank',
            'noopener,noreferrer,width=600,height=400'
          );
          break;
        case 'linkedin':
          window.open(
            'https://www.linkedin.com/sharing/share-offsite/?url=' + pageUrl,
            '_blank',
            'noopener,noreferrer,width=600,height=400'
          );
          break;
        case 'copy':
          navigator.clipboard.writeText(window.location.href).then(function () {
            const original = btn.textContent;
            btn.textContent = 'Copied!';
            setTimeout(function () {
              btn.textContent = original;
            }, 2000);
          }).catch(function () {
            alert('Copy this link: ' + window.location.href);
          });
          break;
      }
    });
  });

  /* ---------- Volunteer Form Validation ---------- */
  const form = document.getElementById('volunteer-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    const fields = {
      fullName: {
        el: document.getElementById('full-name'),
        error: document.getElementById('full-name-error'),
        validate: function (value) {
          if (!value.trim()) return 'Full name is required.';
          if (value.trim().length < 2) return 'Please enter a valid name.';
          return '';
        }
      },
      email: {
        el: document.getElementById('email'),
        error: document.getElementById('email-error'),
        validate: function (value) {
          if (!value.trim()) return 'Email is required.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
          return '';
        }
      },
      phone: {
        el: document.getElementById('phone'),
        error: document.getElementById('phone-error'),
        validate: function (value) {
          if (value.trim() && !/^[+\d\s()-]{7,20}$/.test(value)) {
            return 'Please enter a valid phone number.';
          }
          return '';
        }
      },
      interest: {
        el: document.getElementById('interest'),
        error: document.getElementById('interest-error'),
        validate: function (value) {
          if (!value) return 'Please select an area of interest.';
          return '';
        }
      }
    };

    function showError(field, message) {
      field.el.classList.toggle('is-invalid', !!message);
      field.error.textContent = message;
    }

    function validateField(key) {
      const field = fields[key];
      const message = field.validate(field.el.value);
      showError(field, message);
      return !message;
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener('blur', function () {
        validateField(key);
      });

      fields[key].el.addEventListener('input', function () {
        if (fields[key].el.classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      let isValid = true;
      Object.keys(fields).forEach(function (key) {
        if (!validateField(key)) {
          isValid = false;
        }
      });

      if (!isValid) {
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /*
       * Backend integration point:
       * Replace the block below with a fetch() call to your form endpoint.
       * Example:
       * fetch('/api/volunteer', { method: 'POST', body: new FormData(form) })
       */
      form.querySelector('button[type="submit"]').disabled = true;
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  }
})();
