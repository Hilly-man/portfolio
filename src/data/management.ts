/**
 * PROJECT MANAGEMENT
 * ------------------------------------------------------------------
 * Powers the #management section. Grounded in roles and projects already
 * on the site — no invented team sizes, budgets, tools or metrics.
 *
 * REVIEW: the process copy describes an approach. Edit it to match how you
 * actually run projects, and add concrete facts (team sizes, number of
 * projects delivered, tools such as Jira/Linear/Notion, certifications)
 * only when they're true.
 */

export interface ManagementStep {
  title: string;
  body: string;
  outputs: string[];
}

export interface ManagementCase {
  title: string;
  projectSlug: string;
  what: string;
}

export const managementIntro = {
  role: "CTO / Technical Project Manager at Hexon Solutions Limited",
  lead: "Good software is as much about delivery as it is about code.",
  body: [
    "As CTO and Technical Project Manager at Hexon Solutions, my job is to get projects from a first conversation to a working product — clarifying what the client actually needs, turning that into a scope the team can build, and keeping delivery on track.",
    "Because I'm also an engineer, I can translate between business goals and technical decisions: estimating realistically, spotting risk early, and explaining trade-offs in plain language to people who don't write code.",
  ],
};

export const managementSteps: ManagementStep[] = [
  {
    title: "Discovery",
    body: "Understand the business, the users and the real problem before anything is designed.",
    outputs: ["Stakeholder conversations", "Problem definition"],
  },
  {
    title: "Requirements & scope",
    body: "Turn goals into clear product requirements and a scope everyone agrees on.",
    outputs: ["Product requirements", "Scope & priorities"],
  },
  {
    title: "Technical planning",
    body: "Choose the architecture, break work into milestones and surface risks early.",
    outputs: ["Technical specification", "Milestones", "Risk list"],
  },
  {
    title: "Agile delivery",
    body: "Build in short iterations, review progress often and re-prioritise as we learn.",
    outputs: ["Iterations", "Progress reviews"],
  },
  {
    title: "Communication",
    body: "Keep clients and the team aligned with honest updates — including when something changes.",
    outputs: ["Status updates", "Decision records"],
  },
  {
    title: "Launch & iterate",
    body: "Ship, hand over with documentation, then improve based on how it's actually used.",
    outputs: ["Deployment", "Technical documentation"],
  },
];

export const managementStrengths = [
  "Bridging business goals and engineering decisions",
  "Writing product requirements and technical specifications",
  "Scoping and prioritising work",
  "Agile delivery and iteration",
  "Client and stakeholder communication",
  "Technical documentation and handover",
];

/** Where the practice shows up in the portfolio (links to case studies). */
export const managementCases: ManagementCase[] = [
  {
    title: "Hexon Solutions Limited",
    projectSlug: "hexon-solutions",
    what: "Technical direction and project delivery across client web, mobile and AI work.",
  },
  {
    title: "Prestige Properties Hub",
    projectSlug: "prestige-properties-hub",
    what: "Live real estate marketplace with agent KYC, inspections, offers and a multi-stage managed transaction workflow.",
  },
  {
    title: "CryptoPay",
    projectSlug: "cryptopay",
    what: "Product specification for a payment gateway, wallet and P2P platform — scope, compliance and architecture.",
  },
];
