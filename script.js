const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// IMPORTANT: Replace this with a professional email address you are comfortable sharing.
const contactEmail = 'hananamariam469@gmail.com';
const emailLink = document.querySelector('#email-link');
emailLink.href = `mailto:${contactEmail}?subject=${encodeURIComponent('Website project enquiry')}`;
