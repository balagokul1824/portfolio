// Smooth scroll (fallback for older browsers)
document.querySelectorAll('.nav-links a[href^="#"], .hero-actions a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Close mobile nav after click
    const navLinks = document.querySelector('.nav-links');
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
    }
  });
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Modal handling for project details
document.querySelectorAll('[data-open-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.getAttribute('data-open-modal');
    const backdrop = document.querySelector(`.modal-backdrop[data-modal="${modalId}"]`);
    if (backdrop) {
      backdrop.classList.add('active');
    }
  });
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  const closeBtn = backdrop.querySelector('.modal-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      backdrop.classList.remove('active');
    });
  }

  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) {
      backdrop.classList.remove('active');
    }
  });
});

// Contact form basic client-side validation and fake submit
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in all required fields.';
      formStatus.classList.remove('success');
      formStatus.classList.add('error');
      return;
    }

    // Simple email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.classList.remove('success');
      formStatus.classList.add('error');
      return;
    }

    // Build a CSV row (Excel-readable) and trigger download
    const now = new Date();
    const timestamp = now.toISOString();
    const headers = ['Timestamp', 'Name', 'Email', 'Message'];
    const values = [timestamp, name, email, message];

    const escapeCsv = value =>
      `"${value.replace(/"/g, '""')}"`;

    const csvContent =
      headers.join(',') + '\n' +
      values.map(escapeCsv).join(',') + '\n';

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'contact-message.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    formStatus.textContent = 'Thank you! Your message has been saved as an Excel file.';
    formStatus.classList.remove('error');
    formStatus.classList.add('success');
    contactForm.reset();
  });
}

// Dynamic year in footer
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

