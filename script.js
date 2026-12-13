// Zorvique Technologies — small, dependency-free interaction layer.
const menu = document.querySelector('#menu-overlay');
const openButton = document.querySelector('.menu-toggle');
const closeButton = document.querySelector('.menu-close');
const lenisEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lenis smooth scrolling is loaded from its CDN module. If unavailable, native scrolling remains usable.
let lenis;
if (lenisEnabled) {
  import('https://cdn.jsdelivr.net/npm/lenis@1.3.19/+esm')
    .then(({ default: Lenis }) => {
      lenis = new Lenis({ smoothWheel: true });
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }).catch(() => {});
}

function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  openButton.setAttribute('aria-expanded', String(open));
  document.documentElement.classList.toggle('menu-open', open);
  if (lenis) open ? lenis.stop() : lenis.start();
  if (open) closeButton.focus(); else openButton.focus();
}
openButton.addEventListener('click', () => setMenu(true));
closeButton.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.querySelector('#year').textContent = new Date().getFullYear();

// IMPORTANT: replace this address and the matching mailto values in index.html before launch.
const CONTACT_EMAIL = 'YOUR_EMAIL_HERE';
document.querySelectorAll('a[href^="mailto:YOUR_EMAIL_HERE"]').forEach(a => {
  a.href = `mailto:${CONTACT_EMAIL}`;
});
