/**
 * HOW I BUILD — PROCESS COMPONENT
 * ─────────────────────────────────
 * Renders the six-step building process with a connecting line.
 * Connects directly to the speed philosophy.
 */

const processSteps = [
  {
    name: 'Understand',
    description: 'Start with the actual problem, not the most interesting technical solution. What does "working" actually look like?',
  },
  {
    name: 'Prototype',
    description: 'Build the simplest version that could possibly work. Get something running, even if it\'s rough. Learning by running beats learning by reading.',
  },
  {
    name: 'Integrate',
    description: 'Connect the pieces. Models, tools, data, interfaces. See how the system behaves as a whole rather than in isolation.',
  },
  {
    name: 'Test',
    description: 'Break it deliberately. Find the edge cases. Understand what actually fails and why, not just whether the happy path works.',
  },
  {
    name: 'Iterate',
    description: 'Fix what matters most. Build the next version based on what the previous one revealed. Repeat until the system does what it should.',
  },
  {
    name: 'Ship',
    description: 'Put it somewhere real. Nothing teaches you more than a system encountering the world outside your local machine.',
  },
];

export function renderHowIBuild(profile) {
  renderPhilosophyLine(profile);
  renderSteps();
}

function renderPhilosophyLine(profile) {
  const el = document.getElementById('process-philosophy-line');
  if (!el) return;
  el.textContent = profile?.philosophyExpanded || 'Build quickly. Learn from the result. Iterate. Ship.';
}

function renderSteps() {
  const container = document.getElementById('process-steps');
  if (!container) return;

  container.innerHTML = processSteps
    .map((step, i) => `
      <div class="process__step" role="listitem">
        <div class="process__step-number" aria-hidden="true">${String(i + 1).padStart(2, '0')}</div>
        <div class="process__step-body">
          <div class="process__step-name">${escapeHtml(step.name)}</div>
          <p class="process__step-desc">${escapeHtml(step.description)}</p>
        </div>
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
