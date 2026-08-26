/**
 * INTRODUCTION / ABOUT COMPONENT
 * ────────────────────────────────
 * Renders bio paragraphs, philosophy quote, and status badge.
 */

export function renderIntro(profile) {
  renderBio(profile.bio);
  renderPhilosophy(profile.philosophy);
  renderStatus(profile.status);
}

function renderBio(bio) {
  const container = document.getElementById('intro-bio');
  if (!container || !Array.isArray(bio)) return;

  container.innerHTML = bio
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join('');
}

function renderPhilosophy(philosophy) {
  const el = document.getElementById('intro-philosophy');
  if (!el || !philosophy) return;
  el.textContent = philosophy;
}

function renderStatus(status) {
  const el = document.getElementById('intro-status');
  if (!el || !status) return;

  el.innerHTML = `
    <span class="status-badge">${escapeHtml(status)}</span>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
