import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const stack = project.stack.length > 0 ? project.stack : project.focus;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg-elevated transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong">
      <ProjectVisual
        project={project}
        index={index}
        className="aspect-[16/10] border-b border-line transition-transform duration-700 [&>svg]:transition-transform [&>svg]:duration-700 group-hover:[&>svg]:scale-[1.04] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]"
      />

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">{project.domain}</span>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-5 text-2xl font-medium tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-fg-muted">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={project.stack.length ? "Technology stack" : "Technical focus"}>
          {stack.slice(0, 5).map((t) => (
            <li key={t} className="rounded-md bg-surface px-2 py-1 font-mono text-[0.68rem] text-fg-muted">
              {t}
            </li>
          ))}
          {stack.length > 5 ? (
            <li className="rounded-md px-2 py-1 font-mono text-[0.68rem] text-fg-subtle">+{stack.length - 5}</li>
          ) : null}
        </ul>

        <div className="mt-auto flex items-center justify-between pt-7 text-sm">
          <span className="font-medium text-fg transition-colors group-hover:text-accent-ink">
            Read case study
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-accent-ink group-hover:bg-accent group-hover:text-accent-contrast">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
      {/* Focus ring for the stretched link */}
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-accent-ink group-has-[a:focus-visible]:ring-2" aria-hidden="true" />
    </article>
  );
}
