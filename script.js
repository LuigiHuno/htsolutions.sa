const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#serviceSelect');
    select.value = link.dataset.service;
  });
});

document.querySelector('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get('name').trim();
  const service = data.get('service');
  document.querySelector('#formStatus').textContent = `Thanks, ${name}. This demo form is working visually, but it is not connected to email yet. Connect a form service before publishing.`;
  // TODO: connect this form to Formspree, Netlify Forms, or your own backend.
  // Do not collect or store customer information until a real submission endpoint is configured.
});

document.querySelector('#year').textContent = new Date().getFullYear();
