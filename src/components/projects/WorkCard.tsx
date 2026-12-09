import { ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";
import { GitHubIcon } from "@/components/ui/Icons";
import { cn, statusTone } from "@/lib/utils";
import { ProjectVisual } from "./ProjectVisual";

const MAX_TAGS = 4;

/** Bare domain for display, e.g. "prestigepropertieshub.com". */
function displayDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** "CTO / Technical Project Manager — technical direction…" → "CTO / Technical Project Manager" */
function shortRole(role: string) {
  return role.split(" — ")[0].replace(/\.$/, "");
}

/**
 * Vertical project card for the /projects page:
 * visual (with status chip) · title · role · summary · stack · links.
 * The whole card links to the case study; external links sit above it.
 */
export function WorkCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const usingStack = project.stack.length > 0;
  const tags = usingStack ? project.stack : project.focus;
  const live = statusTone(project.status) === "live";
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg-elevated transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong">
      <div className="relative">
        <ProjectVisual
          project={project}
          index={index}
          className="aspect-[16/10] border-b border-line [&>svg]:transition-transform [&>svg]:duration-700 group-hover:[&>svg]:scale-[1.04] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]"
        />
        <span
          className={cn(
            "absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md",
            live
              ? "border-accent-ink/40 bg-bg/80 text-accent-ink"
              : "border-line-strong bg-bg/80 text-fg",
          )}
        >
          {live ? (
            <span
              className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent"
              aria-hidden="true"
            />
          ) : null}
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="mt-1 shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
          />
        </div>
        <p className="mt-1 text-sm text-fg-subtle">
          {shortRole(project.role)}
          {project.statusNote ? ` · ${project.statusNote}` : ""}
        </p>

        <p className="mt-4 leading-relaxed text-fg-muted">{project.summary}</p>

        <ul
          className="mt-5 flex flex-wrap gap-1.5"
          aria-label={usingStack ? "Technology stack" : "Technical focus"}
        >
          {tags.slice(0, MAX_TAGS).map((t) => (
            <li
              key={t}
              className="rounded-md bg-surface px-2.5 py-1 text-xs text-fg-muted"
            >
              {t}
            </li>
          ))}
          {tags.length > MAX_TAGS ? (
            <li className="px-1.5 py-1 text-xs text-fg-subtle">
              +{tags.length - MAX_TAGS}
            </li>
          ) : null}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 -my-2.5 inline-flex items-center gap-1.5 py-2.5 font-medium text-accent-ink hover:underline"
              >
                <ExternalLink size={14} aria-hidden="true" />
                {displayDomain(project.liveUrl)}
                {live ? null : (
                  <span className="font-normal text-fg-subtle">· Preview</span>
                )}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 -my-2.5 inline-flex items-center gap-1.5 py-2.5 font-medium text-accent-ink hover:underline"
              >
                <GitHubIcon size={14} />
                Source
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
            {!hasLinks ? (
              <span className="text-fg-subtle">Read case study →</span>
            ) : null}
          </div>
        </div>
      </div>
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl ring-accent-ink group-has-[a:focus-visible]:ring-2"
        aria-hidden="true"
      />
    </article>
  );
}
