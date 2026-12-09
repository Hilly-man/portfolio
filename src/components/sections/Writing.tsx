import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { articles } from "@/data/articles";
import type { Article } from "@/types";
import { cn, formatDate, pad } from "@/lib/utils";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Writing() {
  const published = articles.filter((a) => a.status === "Published" && a.body);
  const upcoming = articles.filter((a) => !(a.status === "Published" && a.body));

  return (
    <section id="writing" aria-labelledby="writing-title" className="container-page py-24 md:py-36">
      <SectionHeading
        index="07"
        label="Writing & Notes"
        id="writing-title"
        title={
          <>
            Engineering notes <Accent>&amp; reflections.</Accent>
          </>
        }
        description={
          published.length > 0
            ? "Technical write-ups and personal reflections on building software, products and businesses."
            : "Essays I'm working on about engineering, products and the ideas I've explored. They'll appear here as they're published."
        }
      />

      {published.length > 0 ? (
        <ol className="mb-16 border-t border-line">
          {published.map((a, i) => (
            <ArticleRow key={a.slug} article={a} index={i} />
          ))}
        </ol>
      ) : null}

      {upcoming.length > 0 ? (
        <>
          {published.length > 0 ? <p className="eyebrow mb-6">In the works</p> : null}
          <ol className="border-t border-line">
            {upcoming.map((a, i) => (
              <ArticleRow key={a.slug} article={a} index={published.length + i} />
            ))}
          </ol>
        </>
      ) : null}
    </section>
  );
}

function ArticleRow({ article: a, index }: { article: Article; index: number }) {
  const isPublished = a.status === "Published" && Boolean(a.body);

  const content = (
    <div className="grid gap-3 py-7 md:grid-cols-[3rem_1fr_auto] md:items-baseline md:gap-8">
      <span className="font-mono text-xs text-fg-subtle">{pad(index + 1)}</span>
      <div>
        <h3
          className={cn(
            "text-xl font-medium tracking-tight transition-colors md:text-2xl",
            isPublished ? "group-hover:text-accent-ink" : "text-fg",
          )}
        >
          {a.title}
        </h3>
        <p className="mt-2 max-w-2xl leading-relaxed text-fg-muted">{a.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.7rem] text-fg-subtle">
          {a.tags.map((t) => (
            <li key={t}>#{t.toLowerCase()}</li>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-3 md:justify-end">
        {isPublished && a.publishedAt ? (
          <time dateTime={a.publishedAt} className="font-mono text-xs text-fg-muted">
            {formatDate(a.publishedAt)}
          </time>
        ) : (
          <span className="rounded-full border border-dashed border-line-strong px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-fg-subtle">
            {a.status === "Drafting" ? "Drafting" : "Planned"}
          </span>
        )}
        {isPublished ? (
          <ArrowUpRight
            size={18}
            className="text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
            aria-hidden="true"
          />
        ) : null}
      </div>
    </div>
  );

  return (
    <li className="border-b border-line">
      <Reveal delay={index * 0.03}>
        {isPublished ? (
          <Link href={`/writing/${a.slug}`} className="group block">
            {content}
          </Link>
        ) : (
          <div>{content}</div>
        )}
      </Reveal>
    </li>
  );
}
