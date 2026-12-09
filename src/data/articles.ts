import type { Article } from "@/types";

/**
 * WRITING & ENGINEERING NOTES
 * ------------------------------------------------------------------
 * To publish an article:
 *   1. Set `status: "Published"`
 *   2. Set `publishedAt` to the real ISO date, e.g. "2026-01-15"
 *   3. Add the Markdown content to `body` (headings, lists, code blocks,
 *      links and quotes are all supported).
 *
 * Only published articles get a public page link and a sitemap entry.
 * Planned and drafting articles are listed as "in progress".
 */
export const articles: Article[] = [
  {
    slug: "from-learning-to-building",
    title: "From Learning to Building: My Software Engineering Journey",
    summary:
      "How I moved from studying programming fundamentals at ALX to building APIs, products and a technology business.",
    status: "Planned",
    tags: ["Career", "Reflection"],
  },
  {
    slug: "why-i-enjoy-building-products",
    title: "Why I Enjoy Building Products",
    summary: "On the difference between writing code and building something people use.",
    status: "Planned",
    tags: ["Product"],
  },
  {
    slug: "designing-an-escrow-marketplace-for-nigeria",
    title: "Designing an Escrow Marketplace for Nigeria",
    summary:
      "State machines, payment safety and trust — the design thinking behind Goods.ng.",
    status: "Planned",
    tags: ["Marketplaces", "Architecture"],
  },
  {
    slug: "what-cryptopay-taught-me-about-fintech-architecture",
    title: "What Building CryptoPay Taught Me About Fintech Architecture",
    summary:
      "Ledgers, webhooks, KYC and audit logs — why correctness under failure drives fintech design.",
    status: "Planned",
    tags: ["Fintech", "Backend"],
  },
  {
    slug: "lessons-from-exploring-multiple-startup-ideas",
    title: "Lessons from Exploring Multiple Startup Ideas",
    summary: "What I learned from the ideas that didn't ship — and why I'd explore them again.",
    status: "Planned",
    tags: ["Startups", "Reflection"],
  },
  {
    slug: "why-backend-architecture-matters",
    title: "Why Backend Architecture Matters",
    summary: "The invisible decisions that decide whether a product can grow.",
    status: "Planned",
    tags: ["Backend", "Architecture"],
  },
  {
    slug: "building-software-that-solves-real-problems",
    title: "Building Software That Solves Real Problems",
    summary: "Starting from the problem, not the stack.",
    status: "Planned",
    tags: ["Engineering"],
  },
];

export const publishedArticles = articles.filter(
  (a) => a.status === "Published" && a.body,
);

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
