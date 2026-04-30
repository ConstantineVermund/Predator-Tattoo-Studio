(function () {
  'use strict';

  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    menu.addEventListener('click', function (event) {
      if (event.target && event.target.tagName === 'A') {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImg = document.querySelector('[data-lightbox-img]');
  const lightboxClose = document.querySelector('[data-lightbox-close]');
  const workCards = document.querySelectorAll('[data-lightbox-src]');

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  function openLightbox(src) {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  workCards.forEach(function (card) {
    card.addEventListener('click', function () { openLightbox(card.getAttribute('data-lightbox-src')); });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(card.getAttribute('data-lightbox-src'));
      }
    });
  });

  if (lightbox) lightbox.addEventListener('click', function (event) { if (event.target === lightbox) closeLightbox(); });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeLightbox(); });

  const bookingForm = document.querySelector('[data-booking-form]');
  const success = document.querySelector('[data-form-success]');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!bookingForm.reportValidity()) return;
      const data = new FormData(bookingForm);
      const lines = [];
      lines.push('Predator Tattoo Studio - Session Request');
      lines.push('');
      data.forEach(function (value, key) {
        if (value === 'on') value = 'Yes';
        lines.push(key + ': ' + value);
      });
      const subject = encodeURIComponent('Predator Tattoo Studio - Session Request');
      const body = encodeURIComponent(lines.join('\n'));
      window.location.href = 'mailto:booking@predatortattoostudio.com?subject=' + subject + '&body=' + body;
      if (success) success.hidden = false;
      bookingForm.reset();
    });
  }
})();
