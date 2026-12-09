import type { Metadata } from "next";
import { profile } from "@/data/profile";

/**
 * Per-page metadata builder.
 *
 * Next.js merges metadata shallowly: a page that sets `openGraph` or
 * `twitter` replaces the layout's object entirely. Building every page's
 * metadata here keeps site name, locale, handles and canonicals consistent.
 * Pages link the site-wide social card unless they have their own
 * colocated `opengraph-image` (project case studies do).
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  noindex = false,
  publishedTime,
  absoluteTitle = false,
  ownImage = false,
}: {
  /** Page title; the layout template appends " | Hilkiah Edem". */
  title?: string;
  description: string;
  /** Path from the site root, e.g. "/projects". */
  path: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
  publishedTime?: string;
  /** Use the title as-is, without the layout template. */
  absoluteTitle?: boolean;
  /**
   * True when the route has its own colocated opengraph-image/twitter-image
   * (e.g. project case studies). Otherwise the site-wide card is linked
   * explicitly, because a page that sets `openGraph` doesn't inherit it.
   */
  ownImage?: boolean;
}): Metadata {
  const siteCard = { width: 1200, height: 630, alt: `${profile.name} — ${profile.role}` };
  const fullTitle = title ? (absoluteTitle ? title : `${title} | ${profile.name}`) : profile.seo.title;

  return {
    ...(title ? { title: absoluteTitle ? { absolute: title } : title } : {}),
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type,
      locale: "en_NG",
      siteName: profile.name,
      url: path,
      title: fullTitle,
      description,
      ...(type === "profile" ? { firstName: "Hilkiah", lastName: "Edem" } : {}),
      ...(type === "article" && publishedTime ? { publishedTime, authors: [profile.name] } : {}),
      ...(ownImage ? {} : { images: [{ url: "/opengraph-image", ...siteCard }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(ownImage ? {} : { images: [{ url: "/twitter-image", ...siteCard }] }),
      ...(profile.seo.twitterHandle
        ? { creator: profile.seo.twitterHandle, site: profile.seo.twitterHandle }
        : {}),
    },
  };
}

/** Trim a description to search-snippet length on a word boundary. */
export function snippet(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
