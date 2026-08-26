/**
 * JOURNEY COMPONENT
 * ──────────────────
 * Renders the five-stage visual timeline from journey.js content.
 * Each stage can optionally link to a flagship project.
 */

export function renderJourney(journey) {
  const container = document.getElementById('journey-timeline');
  if (!container || !Array.isArray(journey)) return;

  container.innerHTML = journey
    .map((stage, i) => buildStageHTML(stage, i))
    .join('');
}

function buildStageHTML(stage, index) {
  const projectLink = stage.connection
    ? `<a href="#work" class="journey__stage-link" data-project="${stage.connection}" aria-label="View ${stage.label} project">
         See project
       </a>`
    : '';

  const period = stage.period && !stage.period.includes('[')
    ? `<span class="journey__stage-period">${escapeHtml(stage.period)}</span>`
    : '';

  return `
    <div class="journey__stage" role="listitem" data-stage="${stage.id}">
      <div class="journey__dot" aria-hidden="true"></div>
      <div class="journey__stage-index text-gold">${String(index + 1).padStart(2, '0')}</div>
      <h3 class="journey__stage-label">${escapeHtml(stage.label)}</h3>
      <p class="journey__stage-short">${escapeHtml(stage.short)}</p>
      <p class="journey__stage-description">${escapeHtml(stage.description)}</p>
      ${period}
      ${projectLink}
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
