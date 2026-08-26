/**
 * CUSTOM CURSOR — EXCITING VERSION
 * ──────────────────────────────────
 * Glowing gold cursor with particle trail effect.
 * Ring expands on interactive elements.
 * Shows "VIEW" label over project cards.
 * Magnetic button effect on .magnetic elements.
 * Disabled on touch devices.
 */

import { prefersReducedMotion } from '../utils/reducedMotion.js';

export function initCursor() {
  // Skip on touch devices or reduced motion
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (prefersReducedMotion) return;

  const cursor = document.getElementById('cursor');
  const dot    = cursor?.querySelector('.cursor__dot');
  const ring   = cursor?.querySelector('.cursor__ring');
  const label  = cursor?.querySelector('.cursor__label');

  if (!cursor || !dot || !ring) return;

  // Current and target positions
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let isVisible = false;

  // Particle trail system
  const particles = [];
  const maxParticles = 15;
  let particleIndex = 0;

  // Create particle pool
  for (let i = 0; i < maxParticles; i++) {
    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    particle.style.cssText = `
      position: fixed;
      width: 4px;
      height: 4px;
      background: var(--clr-gold);
      border-radius: 50%;
      pointer-events: none;
      z-index: 999;
      opacity: 0;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(particle);
    particles.push({
      el: particle,
      x: 0,
      y: 0,
      active: false
    });
  }

  let frameCount = 0;

  // Show cursor on first move
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      cursor.style.opacity = '1';
      isVisible = true;
    }

    // Dot follows instantly with glow
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

    // Spawn particles every 3 frames
    frameCount++;
    if (frameCount % 3 === 0) {
      spawnParticle(mouseX, mouseY);
    }
  });

  function spawnParticle(x, y) {
    const p = particles[particleIndex % maxParticles];
    p.x = x;
    p.y = y;
    p.active = true;
    p.el.style.left = x + 'px';
    p.el.style.top = y + 'px';
    p.el.style.opacity = '0.6';
    p.el.style.transform = 'translate(-50%, -50%) scale(1)';

    // Animate particle fade out
    setTimeout(() => {
      p.el.style.opacity = '0';
      p.el.style.transform = 'translate(-50%, -50%) scale(0)';
      p.active = false;
    }, 300);

    particleIndex++;
  }

  // Ring follows with slight spring lag — rAF loop
  function animateRing() {
    const ease = 0.15;
    ringX += (mouseX - ringX) * ease;
    ringY += (mouseY - ringY) * ease;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    label.style.transform = `translate(${ringX + 20}px, ${ringY + 20}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // ── INTERACTION STATES ──────────────────────────────────────────

  // Default hover: links, buttons
  const hoverSelector = 'a, button, [data-cursor="hover"], input, select, textarea';
  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest(hoverSelector);
    if (target && !target.closest('.project-card')) {
      document.body.classList.add('cursor--hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest(hoverSelector);
    if (target) {
      document.body.classList.remove('cursor--hover');
    }
  });

  // Project card: show "VIEW" label
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest('.project-card');
    if (card) {
      document.body.classList.add('cursor--project', 'cursor--view');
      label.textContent = 'VIEW';
    }
  });

  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.project-card');
    if (card) {
      document.body.classList.remove('cursor--project', 'cursor--view');
      label.textContent = '';
    }
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    isVisible = false;
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    isVisible = true;
  });

  // ── MAGNETIC BUTTONS ────────────────────────────────────────────
  initMagneticButtons();
}

function initMagneticButtons() {
  const magneticEls = document.querySelectorAll('.magnetic');
  const strength = 0.35; // magnetic pull strength (0–1)

  magneticEls.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      el.style.transition = 'transform 0.1s ease';
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
      el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });
}
