import type { Principle, SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    description: "APIs and services that are well-structured, secure and predictable.",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "REST API Development",
      "Authentication & Authorization",
      "Database Design",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    description: "Typed, component-driven interfaces with modern React tooling.",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: "smartphone",
    description: "Cross-platform iOS and Android apps with React Native and Flutter, sharing APIs with the web.",
    items: ["React Native", "Flutter", "iOS", "Android", "Cross-Platform Development", "Mobile API Integration"],
  },
  {
    id: "data-infra",
    title: "Databases & Infrastructure",
    icon: "database",
    description: "Data storage, caching, version control and deployment.",
    items: ["PostgreSQL", "Redis", "Git", "GitHub", "Vercel", "Render"],
  },
  {
    id: "engineering",
    title: "Engineering",
    icon: "workflow",
    description: "Designing how the pieces fit before writing them.",
    items: [
      "System Design",
      "API Architecture",
      "Payment Integrations",
      "Third-Party Integrations",
      "Software Architecture",
      "Product Development",
    ],
  },
  {
    id: "ai",
    title: "AI & Emerging Tech",
    icon: "sparkles",
    description: "Practical applications of language models and automation.",
    items: [
      "Large Language Models",
      "AI-Powered Applications",
      "Workflow Automation",
      "AI Agent Exploration",
    ],
  },
  {
    id: "product",
    title: "Project & Product Management",
    icon: "kanban",
    description: "Turning goals into scoped, documented, shippable work.",
    items: [
      "Technical Project Management",
      "Product Requirements",
      "Agile Workflows",
      "Technical Documentation",
      "Product Strategy",
    ],
  },
];

export const principles: Principle[] = [
  {
    title: "Solve the actual problem.",
    body: "Before choosing a framework, I want to understand who is stuck and why. The right solution is often smaller than the first idea.",
  },
  {
    title: "Build for real users.",
    body: "Software is used by people in real conditions — slow networks, unclear forms, busy days. I design for that reality, not the demo.",
  },
  {
    title: "Prioritize maintainability.",
    body: "Code is read far more than it is written. Clear structure, sensible names and boring decisions keep a product alive after launch.",
  },
  {
    title: "Design systems before adding complexity.",
    body: "I sketch the data, states and boundaries first. Complexity should be earned by a real requirement, not added in anticipation.",
  },
  {
    title: "Learn by building.",
    body: "Most of what I know came from building something, getting it wrong, and understanding why. Every project — shipped or not — teaches.",
  },
  {
    title: "Ship, measure and improve.",
    body: "A working version in someone's hands beats a perfect plan. Release, observe what actually happens, then make it better.",
  },
];
