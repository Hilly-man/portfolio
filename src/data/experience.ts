import type { ExperienceEntry } from "@/types";

/**
 * Experience & recognition. Dates are intentionally omitted —
 * add `period: "2024 — Present"` etc. when you want them displayed.
 */
export const experience: ExperienceEntry[] = [
  {
    id: "hexon-solutions",
    organization: "Hexon Solutions Limited",
    role: "CTO / Technical Project Manager",
    kind: "Leadership",
    description:
      "Leading technical direction and managing project delivery end to end — running discovery with clients, writing requirements and technical specifications, planning milestones, coordinating execution across web, mobile and AI work, and keeping stakeholders informed through to launch.",
    focus: ["Technical leadership", "Project management", "Requirements & scoping", "Stakeholder communication", "Solution architecture"],
  },
  {
    id: "hexon-gadgets",
    organization: "Hexon Gadgets",
    role: "E-commerce and Product Development",
    kind: "Product",
    description:
      "A live electronics e-commerce platform — verified new and used devices, trade-ins, online payments with Paystack and Monnify, and delivery across Nigeria.",
    focus: ["E-commerce", "Payment integrations", "Product development"],
  },
  {
    id: "independent",
    organization: "Independent",
    role: "Software Engineering & Product Development",
    kind: "Independent",
    description:
      "Designing and building products and client solutions — backend systems, APIs, marketplaces and fintech products.",
    focus: ["Backend engineering", "Full-stack development", "Product building"],
  },
  {
    id: "alx",
    organization: "ALX Africa",
    role: "Software Engineering Alumni",
    kind: "Education",
    description:
      "Completed software engineering training covering programming fundamentals, problem-solving, backend development and engineering principles.",
    focus: ["Software engineering", "Backend development", "Problem-solving"],
  },  {
    id: "heritage-polytechnic",
    organization: "Heritage Polytechnic",
    role: "HND, Computer Science",
    kind: "Education",
    description: "Higher National Diploma (HND) in Computer Science.",
    focus: ["Computer science"],
  },
];
