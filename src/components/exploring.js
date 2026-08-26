/**
 * CURRENTLY EXPLORING COMPONENT
 * ───────────────────────────────
 * Renders the active interests as staggered pill tags.
 * Lives on the maroon accent section.
 */

export function renderExploring(exploring) {
  const container = document.getElementById('exploring-tags');
  if (!container || !Array.isArray(exploring)) return;

  container.innerHTML = exploring
    .map((item) => `
      <div class="exploring__tag" role="listitem">
        <span class="exploring__tag-dot" aria-hidden="true"></span>
        ${escapeHtml(item.label)}
      </div>
    `)
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
