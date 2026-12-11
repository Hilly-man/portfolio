import type { Profile } from "@/types";

/**
 * Central personal profile.
 *
 * Contact links are intentionally left unset until verified. Anything left
 * `undefined` is hidden across the site, so no dead buttons are rendered.
 * Fill these in and every section (hero, contact, footer, JSON-LD) updates.
 */
/** Public production domain. Override with NEXT_PUBLIC_SITE_URL (e.g. a custom domain). */
const PRODUCTION_URL = "https://hilkiahe.vercel.app";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit && !explicit.includes("your-domain.com")) return explicit.replace(/\/$/, "");
  // Any Vercel build (production or preview) canonicalises to the public domain.
  if (process.env.VERCEL) return PRODUCTION_URL;
  return "http://localhost:3000";
}

export const profile: Profile = {
  name: "Hilkiah Edem",
  shortName: "Hilkiah",
  initials: "HE",
  role: "Software Engineer & Project Manager",
  roles: [
    "Software Engineer",
    "Backend Engineer",
    "Full-Stack Product Developer",
    "Mobile App Developer",
    "Technical Project Manager",
    "Technology Entrepreneur",
    "Product Builder",
  ],
  primaryHeadline: "Software Engineer. Builder. Problem Solver.",
  location: "Lagos, Nigeria",

  // Add your public contact email, e.g. "hello@yourdomain.com"
  email: undefined,
  social: {
    github: "https://github.com/Hilly-man",
    linkedin: "https://www.linkedin.com/in/hilkiah-edem/",
    x: "https://x.com/hilly_man",
  },

  /**
   * Canonical site URL for links, Open Graph, sitemap and robots.
   * Set NEXT_PUBLIC_SITE_URL to your domain; on Vercel the production
   * domain is used automatically as a fallback.
   */
  siteUrl: resolveSiteUrl(),

  availability: {
    enabled: false,
    label: "Open to engineering roles & product collaborations",
  },

  portrait: {
    src: "/images/hilkiah-edem-portrait.png",
    alt: "Portrait of Hilkiah Edem wearing a navy suit, white shirt and red-framed sunglasses",
    width: 1100,
    height: 1100,
  },
  avatar: {
    src: "/images/logo.png",
    alt: "Hilkiah Edem",
  },

  seo: {
    title: "Hilkiah Edem | Software Engineer & Project Manager",
    description:
      "Hilkiah Edem is a software engineer and technical project manager in Lagos, Nigeria — CTO at Hexon Solutions, building web and mobile products and live platforms across e-commerce, real estate, fintech and energy with Python, FastAPI, Next.js, React Native, Flutter and TypeScript.",
    keywords: [
      "Hilkiah Edem",
      "Software Engineer",
      "Technical Project Manager",
      "Project Manager",
      "Backend Engineer",
      "Full-Stack Developer",
      "Mobile App Developer",
      "React Native Developer",
      "Flutter Developer",
      "CTO",
      "Hexon Solutions",
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Fintech",
      "E-commerce",
      "Software Engineer Lagos",
      "Software Engineer Nigeria",
    ],
    twitterHandle: "@hilly_man",
  },
};

/** Whether any direct contact channel is configured. */
export const hasContactChannel = Boolean(
  profile.email || profile.social.linkedin || profile.social.github || profile.social.x,
);
