/* =============================================
   VITALLIFE — MAIN JS
   Nav, Scroll reveal, Countdown, Counters
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* --- English-only: apply data-en text to all bilingual elements --- */
  document.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset.en; });
  document.querySelectorAll('[data-en-placeholder]').forEach(el => { el.placeholder = el.dataset.enPlaceholder; });

  /* --- Hamburger / Mobile Nav --- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* --- Scroll Reveal --- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  /* --- Animated counters --- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const duration = 1200;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current.toLocaleString() + suffix;
            if (current >= target) clearInterval(timer);
          }, 16);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(el => counterObserver.observe(el));
  }

  /* --- Countdown Timer --- */
  const countdownEl = document.getElementById('countdown');
  if (countdownEl) {
    const targetDate = new Date('2025-06-01T08:00:00+07:00');
    function updateCountdown() {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) {
        countdownEl.innerHTML = '<span class="badge badge-gold">Challenge Active!</span>';
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const fmt = n => String(n).padStart(2, '0');
      document.querySelectorAll('[data-countdown-d]').forEach(el => el.textContent = fmt(d));
      document.querySelectorAll('[data-countdown-h]').forEach(el => el.textContent = fmt(h));
      document.querySelectorAll('[data-countdown-m]').forEach(el => el.textContent = fmt(m));
      document.querySelectorAll('[data-countdown-s]').forEach(el => el.textContent = fmt(s));
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* --- Active nav link --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .mobile-nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.style.color = 'var(--gold)';
      link.style.fontWeight = '700';
    }
  });

  /* --- Init Lucide icons --- */
  if (typeof lucide !== 'undefined') lucide.createIcons();

});

/* --- Confetti helper (global) --- */
function launchConfetti() {
  const colors = ['#C9A84C', '#10B981', '#6366F1', '#F97316', '#EC4899', '#3B82F6'];
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  for (let i = 0; i < 60; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti-particle';
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${Math.random() * 8 + 4}px;
      height: ${Math.random() * 8 + 4}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation-delay: ${Math.random() * 0.5}s;
      animation-duration: ${Math.random() * 0.8 + 1}s;
    `;
    container.appendChild(particle);
  }
  setTimeout(() => container.remove(), 2500);
}
