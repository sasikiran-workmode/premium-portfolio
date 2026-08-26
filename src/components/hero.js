/**
 * HERO COMPONENT
 * ───────────────
 * Renders the hero media (video or atmospheric placeholder)
 * and initiates the typewriter sequence.
 */

let heroVideo = null;
let heroSlot = null;

export function initHero(profile) {
  renderHeroMedia(profile);
  renderResumeButton(profile);
}

function renderHeroMedia(profile) {
  heroSlot = document.getElementById('hero-media-slot');
  if (!heroSlot) return;

  const videoPath = '/public/media/hero/hero.webm';

  heroVideo = document.createElement('video');
  heroVideo.className = 'hero__video';
  heroVideo.setAttribute('muted', '');
  heroVideo.setAttribute('playsinline', '');
  heroVideo.setAttribute('aria-hidden', 'true');
  heroVideo.preload = 'auto';
  heroVideo.muted = true;

  const webmSource = document.createElement('source');
  webmSource.src = videoPath;
  webmSource.type = 'video/webm';
  heroVideo.appendChild(webmSource);

  heroVideo.addEventListener('canplaythrough', () => {
    // Don't play yet — wait for loader to complete
    // Just show the video element (hidden until playVideo is called)
  }, { once: true });

  heroVideo.addEventListener('error', () => {
    // Keep atmosphere placeholder visible on error
  });

  heroVideo.load();
}

/**
 * Called after loader reaches 100% to start the video
 */
export function playHeroVideo() {
  if (!heroVideo || !heroSlot) return;

  const atmosphere = heroSlot.querySelector('.hero__media-atmosphere');
  if (atmosphere) atmosphere.style.display = 'none';

  if (!heroSlot.contains(heroVideo)) {
    heroSlot.appendChild(heroVideo);
  }

  heroVideo.play().catch(() => {});
}

function renderResumeButton(profile) {
  const btn = document.getElementById('hero-resume-btn');
  if (!btn) return;
  btn.href = profile?.resume || '#';
}
