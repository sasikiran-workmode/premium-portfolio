/**
 * JOURNEY CONTENT
 * ───────────────
 * Five stages of your evolution as a builder.
 * These render as a visual animated timeline.
 * The `connection` field links a journey stage to a flagship project.
 */

export const journey = [
  {
    id: "learning",
    label: "Learning",
    short: "Building fundamentals.",
    description:
      "Started by understanding software — how it's structured, how it works, how to build things that actually function. The goal was always to make something, not just to study.",
    period: "2022",
    connection: null,
  },
  {
    id: "experimenting",
    label: "Experimenting",
    short: "Turning concepts into working systems.",
    description:
      "Began trying AI and ML ideas in practice. Less about following tutorials, more about what happens when you run the thing — what breaks, what works, what surprises you.",
    period: "2023",
    connection: null,
  },
  {
    id: "systems",
    label: "Systems",
    short: "Thinking in architectures.",
    description:
      "Started thinking beyond individual models — toward the broader system. Context. State. Tools. How information flows. How a model's behavior is determined as much by what surrounds it as by the model itself.",
    period: "2024",
    connection: "project-01",
  },
  {
    id: "agents",
    label: "Agents",
    short: "From answering to doing.",
    description:
      "Explored AI systems that don't just respond to queries — they plan, act, observe outcomes, and continue. The difference between a model that tells you how to do something and one that actually does it.",
    period: "2025",
    connection: "project-02",
  },
  {
    id: "now",
    label: "Now",
    short: "Personalized intelligence.",
    description:
      "Experimenting with what happens when an intelligent system is built around a single person's behavior, patterns, and knowledge gaps rather than a generic user. The most personal experiment I've run.",
    period: "2025 →",
    connection: "project-03",
  },
];
