// Saron Girmay portfolio interactions

// Dynamic greeting: a small personal detail in the hero section.
const greeting = document.getElementById('greeting');
if (greeting) {
  const hour = new Date().getHours();
  greeting.textContent = hour < 12 ? 'Good morning from my corner of the internet ♡' : hour < 18 ? 'Good afternoon from my corner of the internet ♡' : 'Good evening from my corner of the internet ♡';
}

// Current year in the footer.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Light / dark theme toggle. The preference is remembered in this browser.
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('saron-theme');
if (savedTheme === 'dark') document.body.classList.add('dark-theme');
function updateThemeIcon() {
  if (!themeToggle) return;
  themeToggle.innerHTML = document.body.classList.contains('dark-theme')
    ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
  themeToggle.setAttribute('aria-label', document.body.classList.contains('dark-theme') ? 'Switch to light theme' : 'Switch to dark theme');
}
updateThemeIcon();
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('saron-theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
    updateThemeIcon();
  });
}

// Project category filter.
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    projectItems.forEach(item => {
      item.classList.toggle('d-none', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});

// Subtle reveal-on-scroll animation, with a fallback for older browsers.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// Mandatory client-side validation. A valid message opens the visitor's email app.
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    feedback.className = 'form-feedback';
    if (!name || !email || !message) {
      feedback.textContent = 'Please fill in all three fields before sending. ♡';
      feedback.classList.add('error');
      return;
    }
    if (!emailPattern.test(email)) {
      feedback.textContent = 'That email address does not look quite right. Please check it.';
      feedback.classList.add('error');
      return;
    }

    feedback.textContent = 'Your email app should open with your message ready. Thank you!';
    feedback.classList.add('success');
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:sarongirmay77@gmail.com?subject=${subject}&body=${body}`;
  });
}

// Close the mobile menu after a navigation link is selected.
document.querySelectorAll('#mainNav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('mainNav');
    if (menu && menu.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
