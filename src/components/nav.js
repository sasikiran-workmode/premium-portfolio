/**
 * NAVIGATION COMPONENT
 * ─────────────────────
 * - Transparent → frosted glass on scroll
 * - Hide on scroll down, reappear on scroll up
 * - Active section highlighting
 * - Mobile overlay with staggered links
 */

export function initNav(profileName) {
  const nav        = document.getElementById('nav');
  const initialsEl = document.getElementById('nav-initials');
  const menuBtn    = document.getElementById('nav-menu-btn');
  const overlay    = document.getElementById('nav-overlay');
  const navLinks   = document.querySelectorAll('.nav__link');
  const overlayLinks = document.querySelectorAll('.nav__overlay-link');

  if (!nav) return;

  // Set initials from name
  if (initialsEl && profileName && profileName !== '[YOUR FULL NAME]') {
    const parts = profileName.trim().split(' ');
    initialsEl.textContent = parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : profileName.slice(0, 2).toUpperCase();
  } else if (initialsEl) {
    initialsEl.textContent = 'YN'; // placeholder
  }

  // ── SCROLL BEHAVIOR ─────────────────────────────────────────────
  let lastScrollY = 0;
  let ticking = false;

  function onScroll() {
    const scrollY = window.scrollY;

    if (!ticking) {
      requestAnimationFrame(() => {
        // Frosted glass effect
        if (scrollY > 60) {
          nav.classList.add('is-scrolled');
        } else {
          nav.classList.remove('is-scrolled');
        }

        // Hide on scroll down, show on scroll up
        if (scrollY > lastScrollY && scrollY > 200) {
          nav.classList.add('is-hidden');
        } else {
          nav.classList.remove('is-hidden');
        }

        lastScrollY = scrollY;
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ── ACTIVE SECTION DETECTION ────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const linkSection = link.dataset.section;
          link.classList.toggle('is-active', linkSection === id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach((section) => observer.observe(section));

  // ── MOBILE MENU ─────────────────────────────────────────────────
  let menuOpen = false;

  function openMenu() {
    menuOpen = true;
    menuBtn.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menuOpen = false;
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  menuBtn?.addEventListener('click', () => {
    if (menuOpen) closeMenu(); else openMenu();
  });

  // Close on overlay link click
  overlayLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) closeMenu();
  });
}
