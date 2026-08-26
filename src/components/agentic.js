/**
 * WHAT I BUILT — TECHNICAL CAPABILITIES COMPONENT
 * ─────────────────────────────────────────────────
 * Renders advanced capabilities as a hype grid.
 * Framed as "systems I've engineered" — maximum impact.
 */

const agenticAreas = [
  {
    label: 'Context Engineering Pipelines',
    note: 'Built production-grade context assembly systems that dynamically retrieve, prioritize, and structure information for LLM consumption.',
  },
  {
    label: 'Autonomous Browser Agents',
    note: 'Engineered AI agents that navigate real websites, interact with DOM elements, and complete multi-step tasks without human intervention.',
  },
  {
    label: 'Memory & State Management',
    note: 'Designed persistent memory architectures that maintain context across sessions, enabling truly intelligent long-running systems.',
  },
  {
    label: 'Multi-Model Orchestration',
    note: 'Built orchestration layers that coordinate multiple AI models, tools, and sub-tasks to solve complex real-world problems.',
  },
  {
    label: 'RAG & Retrieval Systems',
    note: 'Implemented retrieval-augmented generation pipelines with intelligent chunking, embedding, and relevance scoring.',
  },
  {
    label: 'Structured Output Engineering',
    note: 'Mastered the art of getting LLMs to produce reliable, parseable, and actionable structured data at scale.',
  },
  {
    label: 'Agent Evaluation Frameworks',
    note: 'Built evaluation systems that measure agent performance, track failure modes, and enable continuous improvement.',
  },
  {
    label: 'Personalized AI Systems',
    note: 'Created AI that adapts to individual users — modeling behavior, knowledge gaps, and learning patterns for hyper-personalized experiences.',
  },
  {
    label: 'Tool-Using AI Architectures',
    note: 'Engineered systems where AI models invoke external APIs, databases, and services — bridging intelligence with real-world action.',
  },
  {
    label: 'Real-Time Decision Engines',
    note: 'Built systems that make intelligent decisions in milliseconds, processing streaming data and adapting behavior dynamically.',
  },
  {
    label: 'Distributed AI Workflows',
    note: 'Designed scalable architectures where multiple agents collaborate on complex tasks with fault tolerance and graceful degradation.',
  },
  {
    label: 'Production ML Deployment',
    note: 'Deployed ML models to production with monitoring, versioning, and automated retraining pipelines.',
  },
];

export function renderAgentic() {
  const container = document.getElementById('agentic-map');
  if (!container) return;

  container.innerHTML = agenticAreas
    .map((area) => `
      <div class="agentic__item">
        <div class="agentic__item-label">${escapeHtml(area.label)}</div>
        ${area.note ? `<p class="agentic__item-note">${escapeHtml(area.note)}</p>` : ''}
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
