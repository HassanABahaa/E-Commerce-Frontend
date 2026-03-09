// ── SEARCH OVERLAY ──
const searchOverlay = document.getElementById('searchOverlay');

document.querySelector('.search-open-btn').addEventListener('click', () => {
  searchOverlay.classList.add('active');
  searchOverlay.querySelector('input').focus();
});

document.querySelector('.search-close').addEventListener('click', () => {
  searchOverlay.classList.remove('active');
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') searchOverlay.classList.remove('active');
});


// ── SCROLL ANIMATIONS (fade-up) ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));


// ── COUNTDOWN TIMER ──
let totalSecs = 12 * 3600 + 34 * 60 + 58;

const hoursEl = document.getElementById('hours');
const minsEl  = document.getElementById('mins');
const secsEl  = document.getElementById('secs');

setInterval(() => {
  if (totalSecs <= 0) return;
  totalSecs--;

  const h = Math.floor(totalSecs / 3600);
  const m = Math.floor((totalSecs % 3600) / 60);
  const s = totalSecs % 60;

  hoursEl.textContent = String(h).padStart(2, '0');
  minsEl.textContent  = String(m).padStart(2, '0');
  secsEl.textContent  = String(s).padStart(2, '0');
}, 1000);
