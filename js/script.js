/* The contact form opens a prefilled email draft; sending still happens in the visitor's email app. */
const PORTFOLIO_EMAIL = 'shrvanir891@gmail.com';

const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');
const aboutButton = document.querySelector('.read-more-button');
const aboutMore = document.querySelector('#about-more');
const contactForm = document.querySelector('#contact-form');
const formFeedback = document.querySelector('#form-feedback');

// Keep the chosen color mode between visits; fall back safely if storage is unavailable.
function readSavedTheme() {
  try {
    return localStorage.getItem('shravani-portfolio-theme');
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('shravani-portfolio-theme', theme);
  } catch {
    // The page still works when browser storage is disabled.
  }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  if (themeToggle) {
    const darkModeIsActive = theme === 'dark';
    themeToggle.setAttribute('aria-label', darkModeIsActive ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.title = darkModeIsActive ? 'Switch to light mode' : 'Switch to dark mode';
  }
}

const savedTheme = readSavedTheme();
setTheme(savedTheme === 'dark' ? 'dark' : 'light');

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  saveTheme(nextTheme);
});

// Accessible mobile navigation: toggle, close after navigation, and support Escape.
function closeMenu() {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navMenu.classList.remove('is-open');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  navMenu?.classList.toggle('is-open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});
document.addEventListener('click', (event) => {
  if (navMenu?.classList.contains('is-open') && !event.target.closest('.navbar')) closeMenu();
});

// Expand the second part of the introduction without requiring a page reload.
aboutButton?.addEventListener('click', () => {
  const isExpanded = aboutButton.getAttribute('aria-expanded') === 'true';
  aboutButton.setAttribute('aria-expanded', String(!isExpanded));
  aboutMore.hidden = isExpanded;
  aboutButton.firstChild.textContent = isExpanded ? 'Read more ' : 'Read less ';
});

// Reveal content as it enters the viewport; show everything if IntersectionObserver is unavailable.
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

// The form validates locally and opens the visitor's email app; it does not send data to a server.
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formFeedback.textContent = '';
  formFeedback.className = 'form-feedback';

  if (!contactForm.reportValidity()) {
    formFeedback.textContent = 'Please complete each field with a valid email address.';
    formFeedback.classList.add('is-error');
    return;
  }

  const formData = new FormData(contactForm);
  const senderName = String(formData.get('name')).trim();
  const senderEmail = String(formData.get('email')).trim();
  const message = String(formData.get('message')).trim();
  const subject = encodeURIComponent(`Portfolio message from ${senderName}`);
  const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`);
  window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
  formFeedback.textContent = 'Your email app should open with the message details. Review the draft and press Send to deliver it.';
  formFeedback.classList.add('is-success');
});
