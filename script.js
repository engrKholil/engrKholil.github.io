
'use strict';

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {

  const closeMenu = () => {
    mainNav.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    menuToggle.textContent = '☰';
  };

  menuToggle.addEventListener('click', () => {

    const isOpen = mainNav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));

    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );

    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', event => {
    if (
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) {
      closeMenu();
    }
  });
}


// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ==========================================
// PROJECT FILTERS
// ==========================================

const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    filterButtons.forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    const selectedFilter = button.dataset.filter;

    projectCards.forEach(card => {

      card.hidden =
        selectedFilter !== 'all' &&
        card.dataset.category !== selectedFilter;

    });

  });

});


// ==========================================
// ACCESSIBLE PROJECT DETAILS MODAL
// ==========================================

const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDetail = document.getElementById('modalDetail');

let previousFocus = null;

function openModal(trigger) {

  if (!modal || !modalTitle || !modalDetail) return;

  previousFocus = trigger;

  modalTitle.textContent =
    trigger.dataset.title || 'Project details';

  modalDetail.textContent =
    trigger.dataset.detail || '';

  modal.classList.add('open');

  modal.setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';

  const closeButton = modal.querySelector('.modal-close');

  if (closeButton) {
    closeButton.focus();
  }
}


function closeModal() {

  if (!modal || !modal.classList.contains('open')) return;

  modal.classList.remove('open');

  modal.setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';

  if (previousFocus) {
    previousFocus.focus();
  }

  previousFocus = null;
}


// Open modal buttons
document.querySelectorAll('.details-button').forEach(button => {

  button.addEventListener('click', () => {
    openModal(button);
  });

});


// Close modal controls
if (modal) {

  modal.querySelectorAll('[data-close]').forEach(element => {

    element.addEventListener('click', closeModal);

  });

}


// Escape key and keyboard focus management
document.addEventListener('keydown', event => {

  if (!modal || !modal.classList.contains('open')) return;

  if (event.key === 'Escape') {

    closeModal();
    return;

  }

  if (event.key === 'Tab') {

    const focusable = modal.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === first
    ) {

      event.preventDefault();
      last.focus();

    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {

      event.preventDefault();
      first.focus();

    }

  }

});


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {

  contactForm.addEventListener('submit', event => {

    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    // Important: use namedItem() to avoid the HTML form.name property.
    const name =
      contactForm.elements.namedItem('name').value.trim();

    const email =
      contactForm.elements.namedItem('email').value.trim();

    const message =
      contactForm.elements.namedItem('message').value.trim();

    if (!name || !email || !message) return;

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    if (formStatus) {
      formStatus.textContent =
        'Opening your default email application…';
    }

    window.location.href =
      `mailto:engikholil@gmail.com?subject=${subject}&body=${body}`;

  });

}


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

if (
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {

  try {

    const revealTargets = document.querySelectorAll(
      '.section-heading, .about-text, .timeline-item, ' +
      '.interest-card, .publication, .project-card, ' +
      '.skill-group, .education-grid article, ' +
      '.contact-grid > div, .contact-form'
    );

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add('is-visible');

            currentObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealTargets.forEach((element, index) => {

      element.classList.add('reveal');

      element.style.transitionDelay =
        `${(index % 4) * 70}ms`;

      observer.observe(element);

    });

  } catch (error) {

    document.querySelectorAll('.reveal').forEach(element => {
      element.classList.add('is-visible');
    });

  }

}
