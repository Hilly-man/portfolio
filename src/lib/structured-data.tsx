import { profile } from "@/data/profile";
import type { Project } from "@/types";
import { absoluteUrl, statusTone } from "./utils";

const site = profile.siteUrl;
const personId = absoluteUrl(site, "/#person");
const websiteId = absoluteUrl(site, "/#website");

/** schema.org Person — only includes verified links from profile.ts. */
export function personJsonLd() {
  const sameAs = [profile.social.github, profile.social.linkedin, profile.social.x].filter(
    (v): v is string => Boolean(v),
  );

  return {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: site,
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(site, profile.portrait.src),
      caption: profile.name,
    },
    jobTitle: profile.role,
    description: profile.seo.description,
    ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
    worksFor: {
      "@type": "Organization",
      name: "Hexon Solutions Limited",
      url: "https://hexonsolutions.com/",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Heritage Polytechnic" },
      { "@type": "EducationalOrganization", name: "ALX Africa" },
    ],
    knowsAbout: [
      "Software Engineering",
      "Backend Engineering",
      "Full-Stack Development",
      "Technical Project Management",
      "Python",
      "FastAPI",
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "System Design",
      "Payment Integrations",
      "E-commerce",
      "Fintech",
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site,
    name: profile.name,
    description: profile.seo.description,
    inLanguage: "en",
    image: absoluteUrl(site, "/images/logo-512.png"),
    publisher: { "@id": personId },
  };
}

/** Home page: the person, the site, and the profile page tying them together. */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personJsonLd(),
      websiteJsonLd(),
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl(site, "/#profilepage"),
        url: site,
        name: profile.seo.title,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
    ],
  };
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(site, item.path),
    })),
  };
}

/** /projects: a collection page listing every project. */
export function projectsJsonLd(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: absoluteUrl(site, "/projects"),
        name: `Projects | ${profile.name}`,
        isPartOf: { "@id": websiteId },
        author: { "@id": personId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(site, `/projects/${p.slug}`),
            name: p.title,
          })),
        },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
      ]),
    ],
  };
}

/** /projects/[slug]: the case study, with the real product linked only when live. */
export function projectJsonLd(project: Project) {
  const path = `/projects/${project.slug}`;
  const live = statusTone(project.status) === "live";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": absoluteUrl(site, `${path}#case-study`),
        url: absoluteUrl(site, path),
        name: project.title,
        headline: `${project.title} — case study`,
        description: project.summary,
        genre: project.domain,
        creativeWorkStatus: project.status,
        author: { "@id": personId },
        isPartOf: { "@id": websiteId },
        ...(project.image ? { image: absoluteUrl(site, project.image.src) } : {}),
        ...(project.stack.length > 0 ? { keywords: project.stack.join(", ") } : {}),
        ...(live && project.liveUrl ? { sameAs: project.liveUrl } : {}),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project.title, path },
      ]),
    ],
  };
}

/** /resume: profile page with breadcrumbs. */
export function resumeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: absoluteUrl(site, "/resume"),
        name: `Resume | ${profile.name}`,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Resume", path: "/resume" },
      ]),
    ],
  };
}

/** Serialize JSON-LD safely for a <script> tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Inline JSON-LD script element. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
