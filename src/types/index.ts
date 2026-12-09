/**
 * Shared content types. Every piece of portfolio content in `src/data`
 * is typed against these definitions, so adding a project, milestone or
 * article is a data change only — no component edits required.
 */

export type ProjectStatus =
  | "Live"
  | "Completed"
  | "In Development"
  | "Prototype"
  | "Concept"
  | "Experiment"
  | "Client Project";

export type ProjectCategory =
  | "full-stack"
  | "backend"
  | "fintech"
  | "e-commerce"
  | "ai"
  | "saas"
  | "experiments";

export interface Project {
  /** URL segment: /projects/[slug] */
  slug: string;
  title: string;
  /** Domain label shown on the card, e.g. "Fintech" or "Marketplace". */
  domain: string;
  /** Which filter tabs this project appears under. */
  categories: ProjectCategory[];
  status: ProjectStatus;
  /** Optional clarification shown next to the status, e.g. "Active business". */
  statusNote?: string;
  /** Shown first on the home page when true. */
  featured?: boolean;
  /** One or two sentences for the card. */
  summary: string;
  /** The problem this project addresses. */
  problem: string;
  /** Hilkiah's role on the project. */
  role: string;
  /** Leave empty if the stack has not been decided. */
  stack: string[];
  /** Optional note about the stack (e.g. "varies by client project"). */
  stackNote?: string;
  /** Areas of technical focus. */
  focus: string[];
  /** Key features — planned or shipped, as described by `featuresLabel`. */
  features: string[];
  /** e.g. "Planned scope" for concepts, "Key features" for shipped work. */
  featuresLabel?: string;
  /** Challenges and technical decisions. */
  decisions: string[];
  /** Lessons learned. */
  lessons: string[];
  /** Only set when a real public repository exists. */
  githubUrl?: string;
  /**
   * Only set when a real public deployment exists. For projects that are
   * not "Live" it is labelled as a preview build, never as a live site.
   */
  liveUrl?: string;
  /** Hosting / deployment note, e.g. "Render". */
  deployment?: string;
  /** Optional screenshot in /public. A generated visual is used otherwise. */
  image?: { src: string; alt: string };
}

export interface JourneyMilestone {
  id: string;
  chapter: string;
  title: string;
  description: string;
  highlights: string[];
  /** Leave undefined unless you supply a real date or period. */
  period?: string;
  /** Marks the forward-looking milestone. */
  upcoming?: boolean;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  description: string;
  focus: string[];
  /** Leave undefined unless you supply real dates. */
  period?: string;
  url?: string;
  kind: "Education" | "Leadership" | "Product" | "Independent";
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon:
    | "server"
    | "layout"
    | "smartphone"
    | "database"
    | "workflow"
    | "sparkles"
    | "kanban";
  items: string[];
}

export interface Principle {
  title: string;
  body: string;
}

export interface Exploration {
  id: string;
  title: string;
  /** Links the entry to a project case study when one exists. */
  projectSlug?: string;
  state: "Paused" | "Exploring" | "Parked" | "Ongoing";
  wanted: string;
  why: string;
  learned: string;
  challenges: string;
  revisit: string;
}

export type ArticleStatus = "Published" | "Drafting" | "Planned";

export interface Article {
  slug: string;
  title: string;
  summary: string;
  status: ArticleStatus;
  tags: string[];
  /** ISO date — only set once the article is actually published. */
  publishedAt?: string;
  /** Markdown body. Only rendered when status is "Published". */
  body?: string;
}

export interface SocialLinks {
  /** e.g. "https://github.com/your-handle" */
  github?: string;
  /** e.g. "https://www.linkedin.com/in/your-handle" */
  linkedin?: string;
  /** e.g. "https://x.com/your-handle" */
  x?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  roles: string[];
  primaryHeadline: string;
  location: string;
  /** Used for the decorative coordinate label in the hero. */
  email?: string;
  social: SocialLinks;
  /** Canonical site URL — set NEXT_PUBLIC_SITE_URL in production. */
  siteUrl: string;
  availability: {
    /** Only switch on when it is actually true. */
    enabled: boolean;
    label: string;
  };
  portrait: { src: string; alt: string; width: number; height: number };
  avatar: { src: string; alt: string };
  seo: { title: string; description: string; keywords: string[]; twitterHandle?: string };
}
