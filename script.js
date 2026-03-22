document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollAnimations();
  initMarquee();
  initContactForm();
  initSmoothScroll();
  initFilterTabs();
});


function initNav() {
  const nav        = document.getElementById('nav');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!nav) return;

  // Scroll shrink
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }, { passive: true });

  // Active link detection
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkFile = href.split('/').pop().split('#')[0] || 'index.html';

    if (
      linkFile === filename ||
      (filename === '' && linkFile === 'index.html') ||
      (filename === 'about.html' && linkFile === 'about.html')
    ) {
      if (!href.includes('#') || filename === 'index.html') {
        link.classList.add('is-active');
      }
    }
  });

  // Hamburger toggle
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (
      mobileMenu.classList.contains('is-open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}


function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .slide-up');
  if (!elements.length) return;

  // Use IntersectionObserver if available
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}


function initMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  // Clone the content to create a seamless loop
  // CSS animation moves by -50%, so we need exactly 2× the content
  track.innerHTML += track.innerHTML;
}


function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameField    = document.getElementById('name');
    const emailField   = document.getElementById('email');
    const messageField = document.getElementById('message');

    let valid = true;

    // Validate name
    const fieldNameWrapper = document.getElementById('field-name');
    if (!nameField.value.trim()) {
      fieldNameWrapper.classList.add('has-error');
      valid = false;
    } else {
      fieldNameWrapper.classList.remove('has-error');
    }

    // Validate email
    const fieldEmailWrapper = document.getElementById('field-email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailField.value.trim() || !emailRegex.test(emailField.value.trim())) {
      fieldEmailWrapper.classList.add('has-error');
      valid = false;
    } else {
      fieldEmailWrapper.classList.remove('has-error');
    }

    // Validate message
    const fieldMessageWrapper = document.getElementById('field-message');
    if (!messageField.value.trim()) {
      fieldMessageWrapper.classList.add('has-error');
      valid = false;
    } else {
      fieldMessageWrapper.classList.remove('has-error');
    }

    if (!valid) return;

    const name    = nameField.value.trim();
    const email   = emailField.value.trim();
    const message = messageField.value.trim();

    // Submit to Formspree
    fetch('https://formspree.io/f/xgonbjwk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, email, message })
    })
    .then(res => {
      if (res.ok) {
        form.style.display = 'none';
        if (success) success.classList.add('is-visible');
      } else {
        alert('Something went wrong. Please email me directly at avitra_phon@mymail.sutd.edu.sg');
      }
    })
    .catch(() => {
      alert('Something went wrong. Please email me directly at avitra_phon@mymail.sutd.edu.sg');
    });
  });

  // Clear error on input
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.closest('.form-field').classList.remove('has-error');
    });
  });
}


function initFilterTabs() {
  const tabs  = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card[data-category]');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const cat = tab.dataset.filter;
      cards.forEach(card => {
        const cats = (card.dataset.category || '').split(' ');
        card.classList.toggle('hidden', cat !== 'all' && !cats.includes(cat));
      });
    });
  });
}


function initSmoothScroll() {
  const navHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
  ) || 72;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
