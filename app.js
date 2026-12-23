'use strict';
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
if (toggle && nav) {
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
  });
}

/* Prototype enquiry forms deliberately send nothing. */
document.querySelectorAll('[data-preview-form]').forEach(form => {
  form.addEventListener('submit', event => event.preventDefault());
  form.querySelector('[data-preview-submit]').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    form.querySelector('.form-status').textContent = 'Thank you — this is a prototype, so no enquiry has been sent.';
  });
});
