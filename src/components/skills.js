/**
 * SKILLS COMPONENT
 * ─────────────────
 * Renders skills grouped by capability category.
 * Not a logo wall — just clean grouped lists.
 */

export function renderSkills(skills) {
  const container = document.getElementById('skills-grid');
  if (!container || !Array.isArray(skills)) return;

  container.innerHTML = skills
    .map((group) => buildCategoryHTML(group))
    .join('');
}

function buildCategoryHTML(group) {
  const items = (group.items || []).filter(item => !item.startsWith('['));

  // Skip entirely empty categories
  if (items.length === 0) return '';

  return `
    <div class="skills__category">
      <div class="skills__category-name">${escapeHtml(group.category)}</div>
      <ul class="skills__items" role="list">
        ${items.map(item => `
          <li class="skills__item">${escapeHtml(item)}</li>
        `).join('')}
      </ul>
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
