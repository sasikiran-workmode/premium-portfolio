/**
 * CINEMATIC PRELOADER
 * ────────────────────
 * Black screen → gold line draws → progress number counts to 100
 * → curtains part → hero enters.
 * Runs once per session (stored in sessionStorage).
 */

import { prefersReducedMotion } from '../utils/reducedMotion.js';

const LOADER_SESSION_KEY = 'portfolio_loader_shown';

export function initLoader(onComplete) {
  const loader = document.getElementById('loader');
  if (!loader) { onComplete?.(); return; }

  // Skip on subsequent page visits this session (if desired)
  // const alreadyShown = sessionStorage.getItem(LOADER_SESSION_KEY);
  // Uncomment the above + the sessionStorage.setItem below if you want
  // the loader to only show on the first visit per session.

  if (prefersReducedMotion) {
    // Skip loader entirely — just hide it immediately
    loader.classList.add('is-hidden');
    loader.style.display = 'none';
    onComplete?.();
    return;
  }

  // Start loading sequence
  loader.classList.add('is-loading');

  const progressEl = loader.querySelector('.loader__progress');
  const duration = 1600; // ms — target total loader time
  const start = performance.now();

  function updateProgress(timestamp) {
    const elapsed = timestamp - start;
    const pct = Math.min(Math.floor((elapsed / duration) * 100), 100);

    if (progressEl) {
      progressEl.textContent = String(pct).padStart(2, '0');
    }

    if (pct < 100) {
      requestAnimationFrame(updateProgress);
    } else {
      // Progress complete — begin exit sequence
      exitLoader(loader, onComplete);
    }
  }

  requestAnimationFrame(updateProgress);
}

function exitLoader(loader, onComplete) {
  // Small pause at 100 before curtains part
  setTimeout(() => {
    loader.classList.add('is-exiting');

    // After curtain animation, fully hide loader
    loader.addEventListener('transitionend', () => {
      loader.classList.add('is-hidden');
      loader.style.pointerEvents = 'none';
      // sessionStorage.setItem(LOADER_SESSION_KEY, '1');
      onComplete?.();
    }, { once: true });
  }, 200);
}
