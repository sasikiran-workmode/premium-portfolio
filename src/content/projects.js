/**
 * PROJECTS CONTENT
 * ─────────────────
 * Three flagship projects presented as structured data.
 * Do NOT invent benchmark numbers, accuracy figures, or capabilities.
 * Set link values to null — they will be hidden in the UI until real.
 *
 * Architecture arrays render as animated flow diagrams.
 * Each { label, description } becomes a node in the visual.
 */

export const projects = [

  // ─────────────────────────────────────────────────────────────────
  // PROJECT 01 — CONTEXT ENGINEERING SYSTEM
  // ─────────────────────────────────────────────────────────────────
  {
    id: "project-01",
    index: "01",
    title: "Context Engineering System",
    subtitle: "The information surrounding the model determines what it can do.",
    category: "Agentic AI · Context · Memory",
    status: "In progress",

    problem:
      "Most AI applications focus on the model itself. But getting a model to produce genuinely useful behavior depends almost entirely on what it receives — the context. I became interested in building the layer that assembles, selects, and manages that context.",

    motivation:
      "I wanted to understand not just how to use a model, but how to engineer what the model sees — and how that determines what it does. The model is not the system. The context pipeline is.",

    architecture: [
      {
        label: "User / Task",
        description: "The original goal or query entering the system",
      },
      {
        label: "Context Builder",
        description: "Assembles relevant information specifically for this task",
      },
      {
        label: "Memory + State",
        description: "Prior steps, session history, accumulated state",
      },
      {
        label: "Relevant Information",
        description: "Retrieved, filtered, and prioritized content",
      },
      {
        label: "Tools / Environment",
        description: "Available actions the model can invoke",
      },
      {
        label: "Model",
        description: "Receives the assembled, structured context",
      },
      {
        label: "Action / Response",
        description: "Output: text, structured data, or a tool call",
      },
      {
        label: "New State",
        description: "Updates memory and state for the next step",
      },
    ],

    flow: "The system takes a user task, retrieves relevant context from memory and external sources, prioritizes it based on relevance and recency, and assembles a structured prompt. The model receives this context and produces an output. The system then updates its state based on the result, preparing for the next interaction.",

    challenges: [
      "Managing context window limits across multi-step tasks without losing critical information",
      "Building relevance scoring that adapts to different task types and user patterns",
      "Handling conflicting or redundant information in context without degrading model performance",
    ],

    learnings: [
      "Context quality matters more than model size — a well-structured prompt to a smaller model often outperforms a raw prompt to a larger one",
      "The hardest part is not assembling context, but knowing what to leave out",
    ],

    aftermath: "Building this system changed how I think about AI architecture. The model is just one component — the real engineering is in the pipeline around it.",

    improvements: "I would add adaptive context compression that scales with task complexity, and implement a feedback loop that learns which context patterns produce better results.",

    stack: [
      "Python",
      "FastAPI",
      "OpenAI API",
      "PostgreSQL",
    ],

    links: {
      demo: null,
      github: null,
      video: null,
      docs: null,
    },

    evidence: {
      screenshots: ["https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=85"],
      video: null,
      benchmarks: null,
    },
  },

  // ─────────────────────────────────────────────────────────────────
  // PROJECT 02 — BROWSER AGENT
  // ─────────────────────────────────────────────────────────────────
  {
    id: "project-02",
    index: "02",
    title: "Browser Agent",
    subtitle: "AI moving from answering to doing.",
    category: "Agentic AI · Browser Use · Autonomy",
    status: "Experimental",

    problem:
      "An AI that can tell you how to do something is useful. An AI that can actually do it — navigate a browser, interact with a page, complete a multi-step task — is a different kind of system. I wanted to understand what it takes to build the latter.",

    motivation:
      "I became interested in the gap between 'model answers a question' and 'model executes a task in a real environment.' Building a browser agent meant confronting that gap directly — in code.",

    architecture: [
      {
        label: "Task",
        description: "A real-world goal given to the agent",
      },
      {
        label: "Understand",
        description: "Parse and structure what needs to be done",
      },
      {
        label: "Plan",
        description: "Decompose into steps; identify required browser actions",
      },
      {
        label: "Observe",
        description: "Read the current state of the browser environment",
      },
      {
        label: "Act",
        description: "Execute a specific action: navigate, click, type, extract",
      },
      {
        label: "Verify",
        description: "Check whether the action produced the expected result",
      },
      {
        label: "Continue / Recover",
        description: "Proceed to next step — or adapt if something went wrong",
      },
      {
        label: "Complete",
        description: "Task is finished; return a structured result",
      },
    ],

    modelVsSoftware: {
      model:
        "Decided which element to interact with, what text to type, when to consider a task complete, and how to recover from unexpected states like popups or page changes.",
      software:
        "Handled DOM interaction, screenshot capture, action dispatch, page state reading, browser session management, and error recovery logic.",
    },

    capabilities: [
      "Navigate to a URL and wait for page load",
      "Click an element by description or selector",
      "Extract structured data from a page",
      "Fill form fields and submit",
      "Detect unexpected states and retry with alternative approach",
    ],

    challenges: [
      "Handling dynamic JavaScript-rendered pages that change between observation and action",
      "Element identification across different page structures without hard-coded selectors",
      "Recovery from navigation errors, timeouts, or unexpected layouts",
    ],

    learnings: [
      "The hardest part is not the AI decision-making — it's making the browser interaction reliable enough that the AI can actually use it",
      "Real-world web pages are messy. The gap between 'works in demo' and 'works reliably' is enormous",
    ],

    aftermath: "This project taught me that autonomous systems are only as good as their interaction layer. The model can be brilliant, but if it can't reliably act on the environment, it's useless.",

    improvements: "I would add visual grounding using screenshot analysis, implement a task memory system to learn from past failures, and build a verification layer that confirms task completion.",

    stack: [
      "Python",
      "Playwright",
      "Anthropic Claude",
      "Selenium",
    ],

    links: {
      demo: null,
      github: null,
      video: null,
      docs: null,
    },

    evidence: {
      screenshots: ["https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=85"],
      video: null,
      benchmarks: null,
    },
  },

  // ─────────────────────────────────────────────────────────────────
  // PROJECT 03 — PERSONAL LEARNING TWIN
  // ─────────────────────────────────────────────────────────────────
  {
    id: "project-03",
    index: "03",
    title: "Personal Learning Twin",
    subtitle: "A computational model of how I study.",
    category: "Personalized AI · Memory · Knowledge Systems",
    status: "Experimental",

    problem:
      "What happens when you build an AI system not for generic users, but for one specific person's way of learning? I became curious about whether a system could capture my study patterns, knowledge gaps, and learning sequence — and reason about what I should study next.",

    motivation:
      "Most AI tools are built for the average user. I wanted to explore the opposite: a system built entirely around one person. That person is me, which made it the most personal experiment I've run so far.",

    captures: [
      "Topics currently being studied and their difficulty levels",
      "Learning sequence and topic dependencies",
      "Knowledge gaps identified over time through assessment",
      "Revision patterns and spacing effectiveness",
      "Problem-solving behavior and approach patterns",
      "Resources being used and their effectiveness",
      "Progress state across study sessions",
    ],

    architecture: [
      {
        label: "Study Input",
        description: "Data from study sessions, notes, and self-assessments",
      },
      {
        label: "Knowledge Model",
        description: "Graph representation of current knowledge state",
      },
      {
        label: "Gap Detection",
        description: "Identifies weak areas through pattern analysis",
      },
      {
        label: "Learning Sequencer",
        description: "Recommends next topics based on dependencies and gaps",
      },
      {
        label: "State Update",
        description: "Updates knowledge model after each study session",
      },
    ],

    deeperStory:
      "I am not only building AI systems for generic users. I am experimenting with what happens when an intelligent system is built around one specific person's way of learning — their sequence, their gaps, their patterns. That changes what the system needs to know, how it stores information, and what 'useful' even means.",

    challenges: [
      "Representing evolving knowledge state durably across sessions",
      "Making personalization persist meaningfully without becoming stale",
      "Avoiding incorrect inferences about knowledge gaps from limited data",
    ],

    learnings: [
      "Personalization is not just 'custom settings' — it requires modeling the person as a dynamic system that changes over time",
      "The most valuable insight is often not what the person doesn't know, but what they think they know but don't",
    ],

    aftermath: "This project changed how I study. I now think about learning as a system design problem — inputs, state, transitions, and feedback loops.",

    improvements: "I would add spaced repetition scheduling, integrate with note-taking apps for automatic data collection, and build a visualization of knowledge state evolution over time.",

    stack: [
      "Python",
      "OpenAI API",
      "SQLite",
      "FastAPI",
    ],

    links: {
      demo: null,
      github: null,
      video: null,
      docs: null,
    },

    evidence: {
      screenshots: ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=85"],
      video: null,
      benchmarks: null,
    },
  },

  // ─────────────────────────────────────────────────────────────────
  // PROJECT 04 — MULTI-AGENT ORCHESTRATION SYSTEM
  // ─────────────────────────────────────────────────────────────────
  {
    id: "project-04",
    index: "04",
    title: "Multi-Agent Orchestration",
    subtitle: "When one agent isn't enough, you build a team.",
    category: "Multi-Agent · Coordination · Distributed Systems",
    status: "Experimental",

    problem:
      "Single-agent systems hit a ceiling. Some tasks require parallel execution, domain specialization, or coordinated reasoning across multiple perspectives. I wanted to explore what it takes to make multiple AI agents work together toward a shared objective.",

    motivation:
      "The most interesting AI systems aren't solo performers — they're teams. Understanding how agents communicate, delegate, and resolve conflicts felt like the natural next step after building individual agents.",

    architecture: [
      {
        label: "Task Decomposer",
        description: "Breaks a complex task into subtasks for specialized agents",
      },
      {
        label: "Orchestrator",
        description: "Routes subtasks to the right agent based on capability",
      },
      {
        label: "Agent Pool",
        description: "Collection of specialized agents with different roles",
      },
      {
        label: "Message Bus",
        description: "Structured communication between agents and orchestrator",
      },
      {
        label: "State Manager",
        description: "Tracks progress, shared context, and resolved dependencies",
      },
      {
        label: "Synthesizer",
        description: "Merges agent outputs into a coherent final result",
      },
    ],

    flow: "A task arrives and is decomposed into subtasks. The orchestrator assigns each subtask to the most suitable agent. Agents execute in parallel where possible, communicating progress through the message bus. The state manager tracks dependencies and ensures critical subtasks complete before downstream agents begin. Finally, the synthesizer merges all outputs into a unified result.",

    challenges: [
      "Designing communication protocols that are expressive enough without creating excessive overhead",
      "Handling agent failures gracefully without halting the entire pipeline",
      "Resolving conflicting outputs when agents disagree on interpretation or approach",
    ],

    learnings: [
      "Coordination is harder than computation — getting agents to work together is the real engineering challenge",
      "The orchestrator is the most critical component; its design determines the system's limits",
    ],

    aftermath: "This project fundamentally changed how I think about AI systems. Individual models are powerful, but orchestrated teams of specialized agents are where the real capability emerges.",

    improvements: "I would add adaptive agent selection based on task complexity, implement a learning mechanism where the orchestrator improves routing over time, and build in peer-review between agents before final synthesis.",

    stack: [
      "Python",
      "FastAPI",
      "OpenAI API",
      "Redis",
      "WebSockets",
    ],

    links: {
      demo: null,
      github: null,
      video: null,
      docs: null,
    },

    evidence: {
      screenshots: ["https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=85"],
      video: null,
      benchmarks: null,
    },
  },
];
