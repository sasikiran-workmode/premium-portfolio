/**
 * PROJECTS COMPONENT
 * ───────────────────
 * Renders three flagship project cards in the work showcase.
 * Clicking a card opens the project drawer with full case study.
 * Architecture flows animate node-by-node when drawer opens.
 */

import { animateArchitectureFlow } from '../animations/scrollAnimations.js';
import { pauseScroll, resumeScroll } from '../utils/lenis.js';

export function renderProjects(projects) {
  renderProjectCards(projects);
  initProjectDrawer(projects);
}

// ── PROJECT CARDS ─────────────────────────────────────────────────
function renderProjectCards(projects) {
  const showcase = document.getElementById('work-showcase');
  if (!showcase) return;

  showcase.innerHTML = projects
    .map((project) => buildCardHTML(project))
    .join('');

  // Wire card clicks to open drawer
  showcase.querySelectorAll('.project-card').forEach((card) => {
    const projectId = card.dataset.project;
    card.addEventListener('click', () => openDrawer(projectId));

    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(projectId);
      }
    });
  });
}

function buildCardHTML(project) {
  // Determine cover media
  const hasCoverVideo = project.evidence?.video;
  const hasCoverImage = project.evidence?.screenshots?.[0];

  const mediaHTML = hasCoverVideo
    ? `<video class="project-card__cover" autoplay muted loop playsinline aria-hidden="true">
         <source src="${hasCoverVideo}" type="video/mp4" />
       </video>`
    : hasCoverImage
      ? `<img class="project-card__cover" src="${hasCoverImage}" alt="${escapeHtml(project.title)}" loading="lazy" />`
      : `<div class="project-card__cover" style="background: radial-gradient(ellipse at 40% 50%, rgba(92,10,30,0.6) 0%, transparent 70%), #111114;" aria-hidden="true"></div>`;

  const tags = project.category
    .split('·')
    .map(t => `<span class="project-card__tag">${escapeHtml(t.trim())}</span>`)
    .join('');

  return `
    <article class="project-card" role="listitem" data-project="${project.id}" aria-label="${escapeHtml(project.title)} — ${escapeHtml(project.subtitle)}">
      <div class="project-card__media">
        ${mediaHTML}
        <div class="project-card__overlay" aria-hidden="true"></div>
        <div class="project-card__hover-overlay" aria-hidden="true"></div>
      </div>
      <div class="project-card__info">
        <div class="project-card__index">${escapeHtml(project.index)}</div>
        <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
        <p class="project-card__subtitle">${escapeHtml(project.subtitle)}</p>
        <div class="project-card__category" aria-label="Project categories">${tags}</div>
        <span class="project-card__cta" aria-hidden="true">View project →</span>
      </div>
    </article>
  `;
}

// ── PROJECT DRAWER ────────────────────────────────────────────────
let currentProjectId = null;

function initProjectDrawer(projects) {
  const drawer   = document.getElementById('project-drawer');
  const backdrop = document.getElementById('project-drawer-backdrop');
  const closeBtn = document.getElementById('project-drawer-close');

  if (!drawer) return;

  // Close on backdrop click
  backdrop?.addEventListener('click', closeDrawer);

  // Close button
  closeBtn?.addEventListener('click', closeDrawer);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentProjectId) closeDrawer();
  });

  // Store projects for drawer access
  drawer._projects = projects;
}

function openDrawer(projectId) {
  const drawer  = document.getElementById('project-drawer');
  const content = document.getElementById('project-drawer-content');
  const panel   = document.getElementById('project-drawer-panel');
  if (!drawer || !content || !panel) return;

  const project = drawer._projects?.find(p => p.id === projectId);
  if (!project) return;

  currentProjectId = projectId;
  content.innerHTML = buildDrawerHTML(project);
  drawer.setAttribute('aria-hidden', 'false');
  pauseScroll();

  // Allow scrolling inside the drawer panel (Lenis intercepts wheel events)
  panel._wheelHandler = (e) => {
    e.stopPropagation();
    const canScrollDown = panel.scrollTop < panel.scrollHeight - panel.clientHeight;
    const canScrollUp = panel.scrollTop > 0;

    if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) {
      e.preventDefault();
      panel.scrollTop += e.deltaY;
    }
  };
  panel.addEventListener('wheel', panel._wheelHandler, { passive: false });

  // Animate architecture flow after drawer opens
  setTimeout(() => {
    const flow = content.querySelector('.architecture-flow');
    if (flow) animateArchitectureFlow(flow);
  }, 600);
}

function closeDrawer() {
  const drawer = document.getElementById('project-drawer');
  const panel  = document.getElementById('project-drawer-panel');
  if (!drawer) return;

  // Remove wheel handler
  if (panel && panel._wheelHandler) {
    panel.removeEventListener('wheel', panel._wheelHandler);
    panel._wheelHandler = null;
  }

  drawer.setAttribute('aria-hidden', 'true');
  currentProjectId = null;
  resumeScroll();
}

function buildDrawerHTML(p) {
  return `
    <!-- Header -->
    <div class="drawer-section">
      <div class="drawer-section__label">${escapeHtml(p.index)} — ${escapeHtml(p.category)}</div>
      <h2 class="drawer-section__heading">${escapeHtml(p.title)}</h2>
      <p class="text-muted">${escapeHtml(p.subtitle)}</p>
      ${buildStatusBadge(p.status)}
    </div>

    <!-- Problem + Motivation -->
    <div class="drawer-section">
      <div class="drawer-section__label">The Problem</div>
      <p>${escapeHtml(p.problem)}</p>
      <div class="drawer-section__label" style="margin-top: 1.5rem;">Why I Built It</div>
      <p>${escapeHtml(p.motivation)}</p>
    </div>

    <!-- Architecture -->
    <div class="drawer-section">
      <div class="drawer-section__label">The System</div>
      <div class="architecture-flow" role="list" aria-label="System architecture flow">
        ${buildArchitectureHTML(p.architecture)}
      </div>
    </div>

    <!-- How it works (if provided) -->
    ${p.flow && !p.flow.startsWith('[PLACEHOLDER')
      ? `<div class="drawer-section">
           <div class="drawer-section__label">How It Works</div>
           <p>${escapeHtml(p.flow)}</p>
         </div>`
      : ''}

    <!-- Model vs Software (Project 02 specific) -->
    ${p.modelVsSoftware
      ? buildModelVsSoftwareHTML(p.modelVsSoftware)
      : ''}

    <!-- Challenges -->
    ${buildListSection('Engineering Challenges', p.challenges)}

    <!-- Learnings -->
    ${buildListSection('What I Learned', p.learnings)}

    <!-- Aftermath -->
    ${p.aftermath && !p.aftermath.startsWith('[PLACEHOLDER')
      ? `<div class="drawer-section">
           <div class="drawer-section__label">What Changed After Building It</div>
           <p>${escapeHtml(p.aftermath)}</p>
         </div>`
      : ''}

    <!-- Deeper story (Project 03 specific) -->
    ${p.deeperStory
      ? `<div class="drawer-section">
           <div class="drawer-section__label">The Deeper Idea</div>
           <p>${escapeHtml(p.deeperStory)}</p>
         </div>`
      : ''}

    <!-- Improvements -->
    ${p.improvements && !p.improvements.startsWith('[PLACEHOLDER')
      ? `<div class="drawer-section">
           <div class="drawer-section__label">What I Would Improve</div>
           <p>${escapeHtml(p.improvements)}</p>
         </div>`
      : ''}

    <!-- Stack -->
    <div class="drawer-section">
      <div class="drawer-section__label">Technical Details</div>
      <div class="stack-tags">
        ${p.stack
          .filter(s => !s.startsWith('['))
          .map(s => `<span class="stack-tag">${escapeHtml(s)}</span>`)
          .join('')}
        ${p.stack.filter(s => !s.startsWith('[')).length === 0
          ? '<span class="text-muted" style="font-size: 0.875rem;">[Stack details coming soon]</span>'
          : ''}
      </div>
    </div>

    <!-- Links -->
    ${buildLinksSection(p.links)}
  `;
}

function buildArchitectureHTML(architecture) {
  if (!Array.isArray(architecture)) return '';
  return architecture.map((node, i) => `
    <div class="arch-node" role="listitem">
      <div class="arch-node__connector" aria-hidden="true">
        <div class="arch-node__dot"></div>
        ${i < architecture.length - 1 ? '<div class="arch-node__line"></div>' : ''}
      </div>
      <div class="arch-node__content">
        <div class="arch-node__label">${escapeHtml(node.label)}</div>
        <div class="arch-node__desc">${escapeHtml(node.description)}</div>
      </div>
    </div>
  `).join('');
}

function buildListSection(label, items) {
  if (!Array.isArray(items) || !items.length) return '';
  const filtered = items.filter(i => !i.startsWith('[PLACEHOLDER'));
  if (!filtered.length) return '';

  return `
    <div class="drawer-section">
      <div class="drawer-section__label">${escapeHtml(label)}</div>
      <div class="detail-list">
        ${filtered.map(item => `
          <div class="detail-list__item">
            <p>${escapeHtml(item)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function buildModelVsSoftwareHTML(mvs) {
  if (!mvs) return '';
  const modelFilled = !mvs.model?.startsWith('[PLACEHOLDER');
  const softFilled  = !mvs.software?.startsWith('[PLACEHOLDER');
  if (!modelFilled && !softFilled) return '';

  return `
    <div class="drawer-section">
      <div class="drawer-section__label">What the Model Decided vs. What the Software Executed</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
        <div>
          <div class="drawer-section__label" style="margin-bottom: 0.5rem; color: var(--clr-gold);">Model</div>
          <p style="font-size: 0.875rem;">${escapeHtml(mvs.model || '')}</p>
        </div>
        <div>
          <div class="drawer-section__label" style="margin-bottom: 0.5rem;">Software</div>
          <p style="font-size: 0.875rem;">${escapeHtml(mvs.software || '')}</p>
        </div>
      </div>
    </div>
  `;
}

function buildLinksSection(links) {
  if (!links) return '';
  const linkItems = [
    { key: 'demo',   label: 'Live Demo',       arrow: '↗' },
    { key: 'github', label: 'GitHub',           arrow: '↗' },
    { key: 'video',  label: 'Demo Video',       arrow: '↗' },
    { key: 'docs',   label: 'Documentation',    arrow: '↗' },
  ];

  const activeLinks = linkItems.filter(l => links[l.key]);
  if (!activeLinks.length) return '';

  return `
    <div class="drawer-section">
      <div class="drawer-section__label">Evidence</div>
      <div class="project-links">
        ${activeLinks.map(l => `
          <a href="${links[l.key]}" class="btn btn--outline" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(l.label)} ${l.arrow}
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

function buildStatusBadge(status) {
  if (!status) return '';
  return `<span class="status-badge" style="margin-top: 0.75rem; display: inline-flex;">${escapeHtml(status)}</span>`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
