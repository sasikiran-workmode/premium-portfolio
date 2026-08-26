/**
 * GSAP SCROLL ANIMATIONS
 * ────────────────────────
 * All scroll-driven animations wired via ScrollTrigger.
 * Organized by section, registered after page content is rendered.
 *
 * Call initScrollAnimations() once all components have rendered.
 */

import { prefersReducedMotion } from '../utils/reducedMotion.js';

export function initScrollAnimations() {
  if (prefersReducedMotion) return;
  if (!window.gsap || !window.ScrollTrigger) {
    console.warn('GSAP or ScrollTrigger not loaded — scroll animations skipped.');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.refresh();

  // ── INTRO ──────────────────────────────────────────────────────
  animateIntro();

  // ── JOURNEY ────────────────────────────────────────────────────
  animateJourney();

  // ── PROJECTS (horizontal scroll) ───────────────────────────────
  animateProjectsHorizontal();

  // ── AGENTIC ITEMS ──────────────────────────────────────────────
  animateStaggerReveal('.agentic__item', '.agentic__map');

  // ── PROCESS STEPS ──────────────────────────────────────────────
  animateProcessSteps();

  // ── SKILLS ─────────────────────────────────────────────────────
  animateStaggerReveal('.skills__category', '#skills');

  // ── EDUCATION ──────────────────────────────────────────────────
  animateStaggerReveal('.edu-card, .exp-item', '#education');
}

// ── INTRO section text reveal ─────────────────────────────────────
function animateIntro() {
  const headings = document.querySelectorAll('#intro .reveal-text');
  const bio = document.querySelectorAll('#intro .intro__bio p');
  const philosophy = document.querySelector('#intro .intro__philosophy');
  const status = document.querySelector('#intro .intro__status');

  const targets = [...headings, ...bio, philosophy, status].filter(Boolean);

  targets.forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: i * 0.1,
        scrollTrigger: {
          trigger: '#intro',
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

// ── JOURNEY timeline draw ─────────────────────────────────────────
function animateJourney() {
  const timeline = document.getElementById('journey-timeline');
  const stages = document.querySelectorAll('.journey__stage');

  if (!timeline) return;

  // Draw the gold vertical line
  ScrollTrigger.create({
    trigger: timeline,
    start: 'top 70%',
    onEnter: () => timeline.classList.add('is-drawn'),
  });

  // Reveal each stage with stagger
  stages.forEach((stage, i) => {
    gsap.fromTo(stage,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: stage,
          start: 'top 80%',
          toggleActions: 'play none none none',
          onEnter: () => stage.classList.add('is-visible'),
        },
      }
    );
  });
}

// ── PROJECTS horizontal pin (desktop) ─────────────────────────────
function animateProjectsHorizontal() {
  // Projects scroll independently — no GSAP pin needed.
  // Wheel events are handled in main.js to translate vertical scroll
  // into horizontal scroll within the showcase.
}

// ── PROCESS STEPS animated reveal ────────────────────────────────
function animateProcessSteps() {
  const steps = document.querySelectorAll('.process__step');
  steps.forEach((step, i) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 82%',
      onEnter: () => step.classList.add('is-visible'),
    });
  });
}

// ── GENERIC stagger reveal ────────────────────────────────────────
function animateStaggerReveal(selector, triggerSelector) {
  const items = document.querySelectorAll(selector);
  if (!items.length) return;

  items.forEach((item, i) => {
    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      onEnter: () => {
        setTimeout(() => {
          item.classList.add('is-visible');
        }, i * 80); // 80ms stagger between each
      },
    });
  });
}

/**
 * Architecture diagram node reveal — called when project drawer opens
 * @param {HTMLElement} container — the .architecture-flow element
 */
export function animateArchitectureFlow(container) {
  if (!container || prefersReducedMotion) {
    container?.querySelectorAll('.arch-node').forEach(n => n.classList.add('is-visible'));
    return;
  }

  const nodes = container.querySelectorAll('.arch-node');
  nodes.forEach((node, i) => {
    setTimeout(() => {
      node.classList.add('is-visible');
    }, 100 + i * 120);
  });
}
