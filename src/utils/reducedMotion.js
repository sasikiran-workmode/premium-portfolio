/**
 * REDUCED MOTION DETECTION
 * ─────────────────────────
 * Respects prefers-reduced-motion at the JS level.
 * When reduced motion is preferred:
 *  - GSAP durations are cut to near-zero
 *  - Lenis is disabled (native scroll)
 *  - Cursor effects are disabled
 */

export const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

/**
 * Get a safe animation duration — returns 0 if reduced motion is preferred
 * @param {number} durationSeconds — the intended duration in seconds
 * @returns {number}
 */
export function safeDuration(durationSeconds) {
  return prefersReducedMotion ? 0 : durationSeconds;
}

/**
 * If reduced motion is preferred, add a class to body so CSS can also respond
 */
export function applyReducedMotionClass() {
  if (prefersReducedMotion) {
    document.body.classList.add('reduced-motion');
  }
}
