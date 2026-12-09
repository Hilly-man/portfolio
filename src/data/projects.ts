import type { Project, ProjectCategory, ProjectStatus } from "@/types";

/**
 * PROJECT INVENTORY
 * ------------------------------------------------------------------
 * Add, remove or reorder projects here — the home page grid, filters,
 * detail pages (/projects/[slug]) and sitemap all read from this list.
 *
 * Honesty rules baked into this file:
 *  - `githubUrl` / `liveUrl` are only set for real, public links.
 *  - Concepts and explorations use "Planned scope" for features.
 *  - `decisions` and `lessons` are written as engineering considerations,
 *    not claims about shipped outcomes. REVIEW and rewrite them in your
 *    own words wherever your real experience differs.
 */

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "backend", label: "Backend" },
  { id: "fintech", label: "Fintech" },
  { id: "e-commerce", label: "E-commerce" },
  { id: "saas", label: "SaaS" },
];

export const statusOrder: ProjectStatus[] = [
  "Live",
  "Completed",
  "Client Project",
  "In Development",
  "Prototype",
  "Concept",
  "Experiment",
];

export const projects: Project[] = [
  {
    slug: "hexon-solutions",
    title: "Hexon Solutions Limited",
    domain: "Business · Software Development",
    categories: ["full-stack", "saas"],
    status: "Live",
    statusNote: "Active business",
    featured: true,
    summary:
      "A technology company focused on building digital products, web and mobile applications, AI solutions and technology consulting.",
    problem:
      "Many businesses know they need software but lack a technical partner who can translate business goals into well-scoped, maintainable products — from first conversation to deployment.",
    role: "CTO / Technical Project Manager — technical direction, solution design and delivery.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    stackNote: "Other technologies are chosen per client project.",
    focus: [
      "Software products",
      "Web & mobile applications",
      "AI solutions",
      "Technology consulting",
    ],
    featuresLabel: "Service areas",
    features: [
      "Custom web application development",
      "Mobile application development",
      "AI-powered solutions and automation",
      "Technical consulting and product scoping",
    ],
    decisions: [
      "Standardising on a TypeScript + Next.js foundation so projects share conventions, tooling and reusable patterns.",
      "Treating discovery and requirements as part of engineering — scope is defined before architecture is chosen.",
      "Choosing technology per problem rather than per trend, while keeping a consistent default stack.",
    ],
    lessons: [
      "Running a technology business means engineering and communication are the same job: unclear requirements become unclear software.",
      "Repeatable foundations matter more than clever one-offs when you are delivering for multiple clients.",
    ],
    liveUrl: "https://hexonsolutions.com/",
    image: {
      src: "/projects/hexon-solutions.webp",
      alt: "Hexon Solutions website hero: \"Where bold ideas become smart solutions.\"",
    },
  },
  {
    slug: "prestige-properties-hub",
    title: "Prestige Properties Hub",
    domain: "Real Estate · Marketplace",
    categories: ["full-stack", "saas"],
    status: "Live",
    featured: true,
    summary:
      "A verified real estate marketplace and managed transaction platform connecting buyers and renters with trusted agents across Nigeria.",
    problem:
      "Buying or renting property in Nigeria is high-stakes and trust-dependent: unverified listings, unvetted agents and informal payment steps put buyers at risk. The platform brings verification and a tracked, managed process to the whole transaction.",
    role: "Software engineer — platform development.",
    stack: [],
    focus: [
      "Agent verification (KYC)",
      "Property listings & search",
      "Managed transaction workflow",
      "Role-based dashboards",
      "Admin verification",
    ],
    featuresLabel: "Key features",
    features: [
      "Property search by location, purpose (buy, rent, shortlet), property type and bedrooms",
      "Listings across Lagos (Lekki, Ikoyi, Victoria Island, Ikeja, Ajah) and Abuja",
      "Separate client and agent accounts; agents complete KYC before submitting listings",
      "Transaction flow: show interest, book inspections, submit offers and upload proof of payment",
      "Admin verification of payments and a multi-stage tracked transaction process",
      "Property requests, post-sale ratings and Help Desk support tickets",
    ],
    decisions: [
      "Making verification a core part of the product — agents are vetted through KYC and listings are reviewed before buyers rely on them.",
      "Modelling each deal as a sequence of tracked stages so buyers, agents and admins always know where a transaction stands.",
      "Using payment-proof upload with admin review, keeping a human check on the highest-risk step of the transaction.",
    ],
    lessons: [
      "In real estate, trust is the product: verification and transparency matter as much as search and listings.",
      "A managed workflow with clear stages turns an informal, risky process into one people can follow and audit.",
    ],
    liveUrl: "https://www.prestigepropertieshub.com/",
    image: {
      src: "/projects/prestige-properties-hub.webp",
      alt: "Prestige Properties Hub website hero: \"A place to live. A space to belong.\" with property search",
    },
  },
  {
    slug: "mavicon-energy",
    title: "Mavicon Energy",
    domain: "Energy · E-commerce",
    categories: ["e-commerce", "full-stack"],
    status: "Live",
    summary:
      "An online store supplying solar panels, inverters, lithium batteries and electric vehicles across Nigeria — with nationwide delivery and manufacturer-backed warranties.",
    problem:
      "Buying solar and backup power in Nigeria means comparing technical specifications — panel output, inverter capacity, battery type — across products that look alike. Buyers need clear product information and a seller they can trust to deliver.",
    role: "Software engineer — platform development.",
    stack: [],
    focus: ["Product catalogue", "Technical specifications", "Nationwide delivery", "Warranty information"],
    features: [
      "Catalogue of solar panels, inverters and lithium batteries",
      "Electric vehicles alongside energy products",
      "Nationwide delivery across Nigeria",
      "Manufacturer-backed warranties on every system",
      "Shop by brand and category, with product search, favourites and cart",
      "Installation-ready inverter and battery bundles, plus quote requests",
      "Live stock status: in stock, low stock and pre-order",
    ],
    decisions: [
      "Loading the product catalogue from a CMS feed, with a JSON fallback, so products can be updated without redeploying the site.",
      "Treating technical specifications as structured product data, since buyers compare energy products by their numbers.",
    ],
    lessons: [
      "In energy commerce the specification is the product page — buyers compare numbers before they compare prices.",
    ],
    liveUrl: "https://maviconenergy.com/",
    image: {
      src: "/projects/mavicon-energy.webp",
      alt: "Mavicon Energy store homepage: DYQUE PowerStack 10kWh battery banner and shop-by-brand section",
    },
  },
  {
    slug: "tartr8",
    title: "TARTR8",
    domain: "Games · Digital Products",
    categories: ["full-stack"],
    status: "Live",
    summary:
      "A tech and play hub: quick browser games with accounts and a competitive leaderboard, alongside a technology services arm for design, web, mobile and AI.",
    problem:
      "A tech brand needs a reason for people to visit and come back. Short, replayable games with a public leaderboard give visitors that reason, while the same site introduces the brand's software services.",
    role: "Software engineer — platform development.",
    stack: [],
    focus: ["Browser games", "Leaderboards", "User accounts", "Service enquiries"],
    featuresLabel: "Key features",
    features: [
      "Four quick browser games: Reaction, Memory, Number Rush and Catch",
      "Free accounts with just a username and email",
      "Per-game leaderboard ranking each player's best score",
      "Daily challenge to bring players back",
      "Tech services section — design, product, web, mobile and AI — with enquiry prompts",
      "Light and dark themes",
    ],
    decisions: [
      "Ranking only each player's best score, with ties going to whoever reached it first, so the leaderboard rewards skill rather than volume of plays.",
      "Keeping sign-up to a username and email so players can post a score straight after a game.",
    ],
    lessons: [
      "Fast feedback is the product in casual games — every extra step between a result and the next try costs players.",
    ],
    liveUrl: "https://tartr8.com/",
    image: {
      src: "/projects/tartr8.webp",
      alt: "TARTR8 homepage: \"Built for the next move.\" with quick games, leaderboard highlights and the game lab",
    },
  },
  {
    slug: "hexon-gadgets",
    title: "Hexon Gadgets",
    domain: "E-commerce",
    categories: ["e-commerce", "full-stack"],
    status: "Live",
    featured: true,
    summary:
      "A live electronics store for brand-new and certified used phones, laptops, gaming gadgets and accessories — with trade-ins, online payments and nationwide delivery in Nigeria.",
    problem:
      "Buying gadgets online in Nigeria — especially used devices — often comes with uncertainty around product condition, payment safety and delivery. Customers need a trustworthy, straightforward place to buy.",
    role: "E-commerce and product development — product direction and engineering.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Paystack", "Monnify"],
    focus: ["Product catalogue", "Online payments", "Order fulfilment", "Nationwide delivery"],
    featuresLabel: "Key features",
    features: [
      "Catalogue of brand-new and certified used phones, laptops, gaming gadgets and accessories",
      "Smart search by device name, brand or category",
      "Device trade-in",
      "Product comparison and favourites",
      "Online checkout with Paystack and Monnify",
      "Nationwide delivery across Nigeria",
    ],
    decisions: [
      "Supporting two Nigerian payment providers (Paystack and Monnify) to give customers options and reduce dependency on a single gateway.",
      "Modelling device condition (new vs. used) as first-class product data rather than free text, so it can be filtered and displayed consistently.",
      "Using Next.js for server-rendered product pages that are fast and indexable.",
    ],
    lessons: [
      "Payment integrations are as much about edge cases — pending, failed and duplicated transactions — as about the happy path.",
      "In commerce, trust signals are product features: condition, pricing clarity and delivery expectations all affect conversion.",
    ],
    liveUrl: "https://hexongadgets.com/",
    image: {
      src: "/projects/hexon-gadgets.webp",
      alt: "Hexon Gadgets website hero: \"Accessories That Complete Your Tech.\" with verified gadgets and nationwide delivery",
    },
  },
  {
    slug: "goods-ng",
    title: "Goods.ng",
    domain: "Marketplace",
    categories: ["full-stack", "backend", "e-commerce", "fintech"],
    status: "In Development",
    featured: true,
    summary:
      "A marketplace for buying, selling and trading across Nigeria — with escrow-protected checkout, chat and negotiation with sellers, and instalment payments through Goods Flex.",
    problem:
      "Classified marketplaces connect buyers and sellers, but the transaction itself is often left to trust. Buyers risk paying for items that never arrive or don't match the listing; sellers risk non-payment.",
    role: "Product builder and backend engineer — product design, system architecture and implementation.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
    focus: [
      "Authentication",
      "Marketplace listings",
      "Escrow workflows",
      "Payment safety",
      "Delivery coordination",
      "Transactional reliability",
    ],
    featuresLabel: "Key features (preview build)",
    features: [
      "Listings across categories, filterable by location — every state and the FCT",
      "Chat and negotiate directly with sellers",
      "Protected Checkout: payment held in escrow until the buyer confirms delivery",
      "Goods Flex: pay 40% upfront and the balance over 3 or 6 months, via a lending partner",
      "Verified sellers and business-verified badges",
      "Trending and recently listed feeds, with saved favourites",
    ],
    decisions: [
      "Modelling each order as an explicit state machine (created → funded → shipped → confirmed → released / disputed) so every transition is validated and auditable.",
      "Using PostgreSQL transactions to keep escrow balances and order state consistent — money movement should never be partially applied.",
      "Separating the FastAPI backend from the Next.js frontend so the API can later serve mobile clients.",
    ],
    lessons: [
      "Escrow is a trust product first and a payments product second — the hard part is defining fair rules for every unhappy path.",
      "Idempotency and clear transaction boundaries are non-negotiable once money is involved.",
    ],
    liveUrl: "https://goods-ng.vercel.app/",
    image: {
      src: "/projects/goods-ng.webp",
      alt: "Goods.ng preview build: \"Buy. Sell. Trade with Confidence.\" with categories, buyer protection and Goods Flex",
    },
  },
  {
    slug: "mavicon-investment",
    title: "Mavicon Investment",
    domain: "Real Estate · Investment",
    categories: ["full-stack"],
    status: "In Development",
    summary:
      "A real estate investment website for residential, commercial and landed properties in Lagos — with property listings, inspection booking and investment advisory services.",
    problem:
      "Real estate investment in Nigeria runs on trust and information. Buyers and investors need a clear, reliable place to see what is available, understand the options and take the next step — such as booking an inspection — without friction.",
    role: "Software engineer — platform development.",
    stack: [],
    focus: ["Property listings", "Inspection booking", "Content management", "Lead capture"],
    featuresLabel: "Key features (preview build)",
    features: [
      "Property listings by type — residential, commercial and landed — with price, size, location and amenities",
      "Book an inspection from the site",
      "Service pages: property sales, rentals, investment advisory and property management",
      "Admin area for managing listings, news and testimonials",
      "Newsletter sign-up and WhatsApp chat for enquiries",
      "Virtual property tours section",
    ],
    decisions: [
      "Managing listings, news and testimonials from an admin area so the business can update the site without a developer.",
      "Designing clear empty states for content sections, so the site stays presentable before content is published.",
    ],
    lessons: [
      "In real estate the next step matters as much as the listing — booking an inspection should be one click away.",
    ],
    liveUrl: "https://mavicon-project.vercel.app/",
    image: {
      src: "/projects/mavicon-investment.webp",
      alt: "Mavicon Investment preview build: \"Extraordinary Standard, Extraordinary Results\" hero over a furnished interior",
    },
  },
  {
    slug: "cryptopay",
    title: "CryptoPay",
    domain: "Fintech",
    categories: ["fintech", "backend", "full-stack"],
    status: "In Development",
    statusNote: "Specification & development",
    featured: true,
    summary:
      "A cryptocurrency payment gateway, digital wallet and P2P trading platform — designed for Nigeria first, with a global-ready architecture.",
    problem:
      "Merchants and individuals who want to accept or trade crypto face fragmented tools, unclear compliance and risky P2P trades. A unified gateway with built-in safeguards lowers that barrier.",
    role: "Product builder and backend architect — product specification, system design and engineering.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Redis"],
    focus: [
      "Wallet infrastructure (USDT, BTC, ETH)",
      "Merchant payments",
      "Payment links & invoices",
      "Webhooks",
      "KYC / KYB",
      "P2P escrow",
      "Audit logging",
    ],
    featuresLabel: "Planned scope",
    features: [
      "Multi-asset wallets for USDT, BTC and ETH",
      "Merchant payments, payment links and invoices",
      "Webhooks for merchant integrations",
      "KYC for individuals and KYB for businesses",
      "Peer-to-peer trading protected by escrow",
      "End-to-end audit logging",
    ],
    decisions: [
      "Designing a ledger-first data model: balances are derived from immutable, double-entry ledger records rather than mutable balance fields.",
      "Using Redis for rate limiting, short-lived locks and queues around time-sensitive operations such as P2P trade windows.",
      "Treating webhooks as at-least-once delivery with signed payloads and retries, so merchants can verify and safely deduplicate events.",
      "Keeping region-specific logic (currencies, compliance rules) behind clear boundaries to support expansion beyond Nigeria.",
    ],
    lessons: [
      "Fintech architecture is mostly about correctness under failure: retries, partial failures and reconciliation drive the design.",
      "Compliance (KYC/KYB) and audit trails shape the data model from day one — they are hard to retrofit.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    previous: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  };
}
