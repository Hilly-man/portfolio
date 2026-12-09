import type { JourneyMilestone } from "@/types";

/**
 * Narrative milestones — not employment dates.
 * Add a `period` (e.g. "2023") only when you want a real date shown.
 */
export const journey: JourneyMilestone[] = [
  {
    id: "foundation",
    chapter: "01",
    title: "The Foundation",
    description:
      "Software engineering training with ALX Africa. Learning programming fundamentals, how to break problems down, backend development and the principles that make software reliable.",
    highlights: ["ALX Africa", "Programming fundamentals", "Problem-solving", "Backend basics"],
  },
  {
    id: "engineer",
    chapter: "02",
    title: "Becoming an Engineer",
    description:
      "Moving from understanding concepts to building things that work — APIs, web applications and practical software solutions that other people can actually use.",
    highlights: ["APIs", "Web applications", "Deployments"],
  },
  {
    id: "business",
    chapter: "03",
    title: "Building for Businesses",
    description:
      "Working on Hexon Solutions Limited and Hexon Gadgets — learning how technology solves business problems, and how product, payments and operations connect.",
    highlights: ["Hexon Solutions", "Hexon Gadgets", "Payments", "E-commerce"],
  },
  {
    id: "product",
    chapter: "04",
    title: "Becoming a Product Builder",
    description:
      "Exploring ambitious products — Goods.ng, CryptoPay and other platforms. Thinking in systems, trust, and how products create value.",
    highlights: ["Goods.ng", "CryptoPay", "Marketplaces", "Fintech"],
  },
  {
    id: "ai",
    chapter: "05",
    title: "Exploring AI & Emerging Technology",
    description:
      "Experimenting with AI-powered solutions — document intelligence, automation and intelligent workflows — and learning where they genuinely help.",
    highlights: ["LLMs", "Document intelligence", "Automation", "Agents"],
  },
  {
    id: "next",
    chapter: "06",
    title: "What's Next",
    description:
      "Sharpening engineering depth, going further into system design, shipping meaningful products and building technology businesses that last.",
    highlights: ["System design", "Shipping", "Technology businesses"],
    upcoming: true,
  },
];
