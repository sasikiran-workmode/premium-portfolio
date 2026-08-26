/**
 * LENIS SMOOTH SCROLL INITIALIZATION
 * ─────────────────────────────────────
 * Weighted, smooth scroll using Lenis.
 * GSAP ScrollTrigger is wired to Lenis's raf loop.
 */

export function initLenis() {
  if (typeof Lenis === 'undefined') {
    console.warn('Lenis not loaded — smooth scroll disabled.');
    return null;
  }

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.5,
    infinite: false,
  });

  // Wire Lenis to GSAP's ticker so ScrollTrigger stays in sync
  if (window.gsap && window.ScrollTrigger) {
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    // Fallback: use requestAnimationFrame directly
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Expose on window for other modules to access
  window.__lenis = lenis;

  return lenis;
}

/**
 * Pause smooth scroll — used when drawer/overlay is open
 */
export function pauseScroll() {
  if (window.__lenis) window.__lenis.stop();
}

/**
 * Resume smooth scroll
 */
export function resumeScroll() {
  if (window.__lenis) window.__lenis.start();
}
