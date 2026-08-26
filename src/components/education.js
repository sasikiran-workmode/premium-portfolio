/**
 * EDUCATION + EXPERIENCE COMPONENT
 * ──────────────────────────────────
 * Renders education cards and experience items.
 * Only shows fields that have real content.
 */

export function renderEducation(education, experience) {
  renderEducationList(education);
  renderExperienceList(experience);
}

function renderEducationList(education) {
  const container = document.getElementById('education-list');
  if (!container || !Array.isArray(education)) return;

  container.innerHTML = education
    .map((edu) => buildEduCardHTML(edu))
    .join('');
}

function buildEduCardHTML(edu) {
  const gpa = edu.gpa && !String(edu.gpa).startsWith('[')
    ? `<div class="edu-card__degree">GPA: ${escapeHtml(String(edu.gpa))}</div>`
    : '';

  const courses = (edu.relevantCourses || []).filter(c => !c.startsWith('['));
  const coursesHTML = courses.length > 0
    ? `<div class="edu-card__courses">
         <div class="edu-card__courses-label">Relevant Coursework</div>
         <ul class="edu-card__course-list">
           ${courses.map(c => `<li class="edu-card__course">${escapeHtml(c)}</li>`).join('')}
         </ul>
       </div>`
    : '';

  const period = edu.period && !edu.period.startsWith('[')
    ? `<div class="edu-card__period">${escapeHtml(edu.period)}</div>`
    : '';

  const note = edu.note && !edu.note.startsWith('[')
    ? `<p class="edu-card__degree" style="margin-top: 0.5rem; color: var(--clr-muted);">${escapeHtml(edu.note)}</p>`
    : '';

  return `
    <div class="edu-card">
      <div class="edu-card__institution">${escapeHtml(edu.institution)}</div>
      <div class="edu-card__field">${escapeHtml(edu.field)}</div>
      <div class="edu-card__degree">${escapeHtml(edu.degree)}</div>
      ${period}
      ${gpa}
      ${note}
      ${coursesHTML}
    </div>
  `;
}

function renderExperienceList(experience) {
  const container = document.getElementById('experience-list');
  if (!container || !Array.isArray(experience)) return;

  // Filter out entirely placeholder items (all fields still [PLACEHOLDER])
  const realItems = experience.filter(e =>
    e.title && !e.title.startsWith('[') &&
    e.organization && !e.organization.startsWith('[')
  );

  if (realItems.length === 0) {
    container.innerHTML = `
      <p class="text-muted" style="font-size: 0.875rem; font-style: italic;">
        [Experience details coming soon]
      </p>
    `;
    return;
  }

  container.innerHTML = realItems
    .map((item) => buildExpItemHTML(item))
    .join('');
}

function buildExpItemHTML(item) {
  const typeLabels = {
    internship: 'Internship',
    research: 'Research',
    competition: 'Competition',
    achievement: 'Achievement',
    'open-source': 'Open Source',
  };

  const typeLabel = typeLabels[item.type] || escapeHtml(item.type || '');

  const result = item.result && !item.result.startsWith('[')
    ? `<span class="exp-item__result">${escapeHtml(item.result)}</span>`
    : '';

  const period = item.period && !item.period.startsWith('[')
    ? `<div class="exp-item__period">${escapeHtml(item.period)}</div>`
    : '';

  const link = item.link
    ? `<a href="${item.link}" class="btn btn--ghost" style="margin-top: 0.75rem; font-size: 0.75rem;" target="_blank" rel="noopener noreferrer">View ↗</a>`
    : '';

  return `
    <div class="exp-item">
      <div class="exp-item__type">${typeLabel}</div>
      <div class="exp-item__title">${escapeHtml(item.title)}</div>
      <div class="exp-item__org">${escapeHtml(item.organization)}</div>
      ${period}
      <p class="exp-item__desc">${escapeHtml(item.description || '')}</p>
      ${result}
      ${link}
    </div>
  `;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
