/**
 * MAIN ENTRY POINT
 * ─────────────────
 * Orchestrates: loader → content render → animations → interactions.
 *
 * Execution order:
 * 1. Import all content data
 * 2. Show preloader
 * 3. Render all components
 * 4. Initialize Lenis smooth scroll
 * 5. On loader complete: typewriter + GSAP scroll animations + cursor
 */

// ── CONTENT DATA ──────────────────────────────────────────────────
import { profile }    from './content/profile.js';
import { journey }    from './content/journey.js';
import { projects }   from './content/projects.js';
import { skills }     from './content/skills.js';
import { education }  from './content/education.js';
import { experience } from './content/experience.js';
import { links }      from './content/links.js';

// ── COMPONENTS ────────────────────────────────────────────────────
import { initNav }          from './components/nav.js';
import { initHero, playHeroVideo } from './components/hero.js';
import { renderIntro }      from './components/intro.js';
import { renderJourney }    from './components/journey.js';
import { renderProjects }   from './components/projects.js';
import { renderAgentic }    from './components/agentic.js';
import { renderHowIBuild }  from './components/howibuild.js';
import { renderSkills }     from './components/skills.js';
import { renderEducation }  from './components/education.js';
import { renderContact }    from './components/contact.js';

// ── ANIMATIONS ────────────────────────────────────────────────────
import { initLoader }              from './animations/loader.js';
import { initTypewriter }          from './animations/typewriter.js';
import { initCursor }              from './animations/cursor.js';
import { initScrollAnimations }    from './animations/scrollAnimations.js';

// ── UTILITIES ─────────────────────────────────────────────────────
import { initLenis }           from './utils/lenis.js';
import { applyReducedMotionClass } from './utils/reducedMotion.js';

// ── BOOT ──────────────────────────────────────────────────────────
(function boot() {
  // 1. Apply reduced motion class to body if needed
  applyReducedMotionClass();

  // 2. Render all page content immediately (before loader exits)
  //    so content is ready when the curtain parts
  renderAllContent();

  // 3. Initialize navigation
  initNav(profile.name);

  // 4. Start smooth scroll
  initLenis();

  // 5. Start preloader — callback fires when loader exits
  initLoader(onLoaderComplete);
})();

// ── RENDER ALL CONTENT ────────────────────────────────────────────
function renderAllContent() {
  // Hero (sets up media element)
  initHero(profile);

  // Introduction / About
  renderIntro(profile);

  // Journey timeline
  renderJourney(journey);

  // Three flagship projects
  renderProjects(projects);

  // What I built — capabilities
  renderAgentic();

  // How I build — process steps
  renderHowIBuild(profile);

  // Skills by category
  renderSkills(skills);

  // Education + Experience
  renderEducation(education, experience);

  // Contact / footer links
  renderContact(links, profile);

  // Initialize work section arrows
  initWorkArrows();
}

// ── POST-LOADER SEQUENCE ──────────────────────────────────────────
function onLoaderComplete() {
  // A. Play hero video after loader completes
  playHeroVideo();

  // B. Start typewriter on the hero name
  initTypewriter(profile.name, () => {
    // C. After typewriter completes, wire up all scroll animations
    //    (small delay ensures GSAP sees final layout)
    setTimeout(() => {
      initScrollAnimations();
    }, 100);
  });

  // D. Initialize custom cursor (desktop only)
  initCursor();
}

// ── WORK SECTION ARROWS ──────────────────────────────────────────
function initWorkArrows() {
  const showcase = document.getElementById('work-showcase');
  const leftArrow = document.getElementById('work-arrow-left');
  const rightArrow = document.getElementById('work-arrow-right');

  if (!showcase || !leftArrow || !rightArrow) return;

  const scrollAmount = 400;

  leftArrow.addEventListener('click', () => {
    showcase.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  rightArrow.addEventListener('click', () => {
    showcase.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  // Independent horizontal scroll — translate vertical wheel into horizontal
  showcase.addEventListener('wheel', (e) => {
    // Only intercept if there's room to scroll horizontally
    const canScrollRight = showcase.scrollLeft < showcase.scrollWidth - showcase.clientWidth;
    const canScrollLeft = showcase.scrollLeft > 0;

    if ((e.deltaY > 0 && canScrollRight) || (e.deltaY < 0 && canScrollLeft)) {
      e.preventDefault();
      showcase.scrollBy({ left: e.deltaY, behavior: 'auto' });
    }
  }, { passive: false });
}
