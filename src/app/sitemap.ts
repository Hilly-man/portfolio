import type { MetadataRoute } from "next";
import { publishedArticles } from "@/data/articles";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl;
  return [
    { url: absoluteUrl(base, "/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl(base, "/projects"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl(base, "/resume"), changeFrequency: "monthly", priority: 0.9 },
    ...projects.map((p) => ({
      url: absoluteUrl(base, `/projects/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.8 : 0.6,
    })),
    ...publishedArticles.map((a) => ({
      url: absoluteUrl(base, `/writing/${a.slug}`),
      ...(a.publishedAt ? { lastModified: a.publishedAt } : {}),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
