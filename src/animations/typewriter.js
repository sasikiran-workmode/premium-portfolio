/**
 * HERO TYPEWRITER ANIMATION
 * ──────────────────────────
 * Types the hero name character by character.
 * Gold cursor blinks during typing.
 * After completion: cursor blinks briefly, then fades.
 * Name stays permanently — NEVER resets or replays.
 * After name is done: tagline fades in, scroll indicator appears.
 */

import { prefersReducedMotion } from '../utils/reducedMotion.js';

const CHAR_DELAY = 65;     // ms between characters
const CURSOR_BLINK_COUNT = 3; // blink cycles after name completes
const CURSOR_FADE_DELAY = 600; // ms before cursor fades after blinking

export function initTypewriter(name, onComplete) {
  const nameTextEl = document.getElementById('hero-name-text');
  const cursorEl   = document.getElementById('hero-cursor');
  const taglineEl  = document.getElementById('hero-tagline');
  const scrollEl   = document.querySelector('.hero__scroll-indicator');

  if (!nameTextEl || !cursorEl || !name) {
    // No name provided — show placeholder and skip
    if (nameTextEl) nameTextEl.textContent = '[YOUR FULL NAME]';
    revealAfterName(taglineEl, scrollEl);
    onComplete?.();
    return;
  }

  if (prefersReducedMotion) {
    // Instant reveal without animation
    nameTextEl.textContent = name;
    cursorEl.classList.add('is-hidden');
    revealAfterName(taglineEl, scrollEl);
    onComplete?.();
    return;
  }

  const chars = name.split('');
  let charIndex = 0;

  // Cursor starts visible and blinking
  cursorEl.classList.remove('is-hidden');

  function typeNextChar() {
    if (charIndex < chars.length) {
      nameTextEl.textContent += chars[charIndex];
      charIndex++;
      setTimeout(typeNextChar, CHAR_DELAY);
    } else {
      // Name is complete — finish cursor sequence
      finishCursor(cursorEl, taglineEl, scrollEl, onComplete);
    }
  }

  // Brief delay before typing begins (allows hero to settle)
  setTimeout(typeNextChar, 300);
}

function finishCursor(cursorEl, taglineEl, scrollEl, onComplete) {
  // Mark cursor as "done typing" — CSS handles blink-then-fade
  cursorEl.classList.add('is-done');

  // After blink sequence completes, hide cursor permanently
  const blinkDuration = CURSOR_BLINK_COUNT * 800; // 800ms per blink cycle
  setTimeout(() => {
    cursorEl.classList.add('is-hidden');
    revealAfterName(taglineEl, scrollEl);
    onComplete?.();
  }, blinkDuration + CURSOR_FADE_DELAY);
}

function revealAfterName(taglineEl, scrollEl) {
  // Tagline fades in
  if (taglineEl) {
    setTimeout(() => {
      taglineEl.classList.add('is-visible');
    }, 150);
  }

  // Code mantra fades in after tagline
  const codeMantra = document.querySelector('.hero__code-mantra');
  if (codeMantra) {
    setTimeout(() => {
      codeMantra.classList.add('is-visible');
    }, 400);
  }

  // Scroll indicator appears after tagline
  if (scrollEl) {
    setTimeout(() => {
      scrollEl.classList.add('is-visible');
    }, 600);
  }
}
