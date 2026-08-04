// ---- Theme toggle ----
const root = document.documentElement;
const toggleBtn = document.getElementById('theme-toggle');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  toggleBtn.setAttribute('aria-pressed', theme === 'dark');
  toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  localStorage.setItem('gallery-theme', theme);
}

// Respect saved preference, then system preference, then default to light
const saved = localStorage.getItem('gallery-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(saved || (prefersDark ? 'dark' : 'light'));

toggleBtn.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ---- Fade-in on scroll ----
const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const index = Number(card.dataset.index) || 0;
        // stagger each card slightly so they don't all pop at once
        card.style.animationDelay = `${index * 0.12}s`;
        card.classList.add('is-visible');
        observer.unobserve(card);
      }
    });
  },
  { threshold: 0.15 }
);

cards.forEach((card) => observer.observe(card));

// ---- Add to bag micro-interaction ----
document.querySelectorAll('.btn-add').forEach((btn) => {
  btn.addEventListener('click', () => {
    const original = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1200);
  });// ---- Theme toggle ----
... (everything down to) ...
toggleBtn.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});
});