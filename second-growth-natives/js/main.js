/* =============================================
   Second Growth Natives — Main JS
   ============================================= */

// Mobile nav toggle
const toggle    = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
const navCta    = document.querySelector('.nav-cta');

if (toggle) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    if (navCta) navCta.classList.toggle('open');
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
  });
}

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    if (navCta) navCta.classList.remove('open');
  });
});

// Mark active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href').split('/').pop();
  if (href === currentPage) link.classList.add('active');
});

// Contact form handler (placeholder — replace with backend/email service)
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const success = document.querySelector('.form-success');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    // Simulate send — wire up to Formspree / EmailJS / cPanel SMTP
    setTimeout(() => {
      contactForm.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
      if (success) {
        success.style.display = 'block';
        setTimeout(() => success.style.display = 'none', 5000);
      }
    }, 1200);
  });
}

// Scroll-based header shadow
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 20
      ? '0 4px 20px rgba(45,74,30,.2)'
      : '0 2px 12px rgba(45,74,30,.15)';
  });
}

// Simple fade-in on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .testimonial-card, .why-list li').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
