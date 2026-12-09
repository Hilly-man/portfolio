import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata, snippet } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Markdown from "react-markdown";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { articles, getArticle } from "@/data/articles";
import { profile } from "@/data/profile";
import { formatDate } from "@/lib/utils";
import { jsonLdString } from "@/lib/structured-data";

export function generateStaticParams() {
  // Every article gets a route; unpublished ones render a "coming soon" note.
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found", robots: { index: false, follow: false } };
  const isPublished = article.status === "Published" && Boolean(article.body);

  return pageMetadata({
    title: article.title,
    description: snippet(article.summary),
    path: `/writing/${article.slug}`,
    type: "article",
    noindex: !isPublished,
    publishedTime: article.publishedAt,
  });
}

/** Navbar and footer form the shared App Shell; the URL-specific article streams in. */
export default function ArticlePage({ params }: PageProps<"/writing/[slug]">) {
  return (
    <>
      <Navbar variant="page" />
      <main id="main" className="pt-[4.5rem]">
        <Suspense fallback={<PageSkeleton />}>
          <ArticleContent params={params} />
        </Suspense>
      </main>
      <Footer onHome={false} />
    </>
  );
}

async function ArticleContent({ params }: { params: PageProps<"/writing/[slug]">["params"] }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const isPublished = article.status === "Published" && Boolean(article.body);

  const jsonLd = isPublished
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.summary,
        author: { "@type": "Person", name: profile.name, url: profile.siteUrl },
        ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
      }
    : null;

  return (
    <>
      {jsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      ) : null}
        <div className="container-page">
        <article className="mx-auto max-w-3xl py-16 md:py-24">
          <Link
            href="/#writing"
            className="group -my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            All writing
          </Link>

          <header className="mt-12 border-b border-line pb-10">
            <div className="flex flex-wrap items-center gap-3">
              {isPublished && article.publishedAt ? (
                <time dateTime={article.publishedAt} className="eyebrow">
                  {formatDate(article.publishedAt)}
                </time>
              ) : (
                <span className="eyebrow text-accent-ink">{article.status}</span>
              )}
              {article.tags.map((t) => (
                <span key={t} className="eyebrow">
                  · {t}
                </span>
              ))}
            </div>
            <h1 className="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-balance md:text-6xl">
              {article.title}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-fg-muted">{article.summary}</p>
            <p className="mt-6 text-sm text-fg-subtle">By {profile.name}</p>
          </header>

          {isPublished ? (
            <div className="prose-article mt-12">
              <Markdown>{article.body}</Markdown>
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-dashed border-line-strong p-8">
              <p className="font-serif text-2xl italic">This piece is still being written.</p>
              <p className="mt-3 leading-relaxed text-fg-muted">
                It hasn&apos;t been published yet. Check back soon — or head back to the portfolio to
                explore projects and engineering notes in the meantime.
              </p>
              <Link
                href="/#projects"
                className="mt-4 inline-flex items-center gap-2 py-2.5 text-sm font-medium text-fg underline underline-offset-4 hover:text-accent-ink"
              >
                Explore projects
              </Link>
            </div>
          )}
        </article>
        </div>
    </>
  );
}
