import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  getAdjacentProjects,
  projectCategories,
  projects,
} from "@/data/projects";
import type { Project } from "@/types";
import { pad, statusTone } from "@/lib/utils";
import { GitHubIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectDetails({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  const { previous, next } = getAdjacentProjects(project.slug);
  const categoryLabels = project.categories
    .map((c) => projectCategories.find((pc) => pc.id === c)?.label)
    .filter(Boolean);

  return (
    <article className="pt-[4.5rem]">
      {/* Header */}
      <header className="container-page pt-12 md:pt-20">
        <Link
          href="/projects"
          className="group -my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          All projects
        </Link>

        <Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="eyebrow text-accent-ink">
              Project {pad(index + 1)}
            </span>
            <span className="eyebrow">· {project.domain}</span>
          </div>
          <h1 className="text-display mt-6 max-w-5xl text-balance">
            {project.title}
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-fg-muted md:text-2xl md:leading-relaxed">
            {project.summary}
          </p>
        </Reveal>

        {/* Meta strip */}
        <Reveal delay={0.1}>
          <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <Meta label="Status">
              <StatusBadge status={project.status} />
              {project.statusNote ? (
                <p className="mt-2 text-sm text-fg-muted">
                  {project.statusNote}
                </p>
              ) : null}
            </Meta>
            <Meta label="Role">
              <p className="text-sm leading-relaxed text-fg">{project.role}</p>
            </Meta>
            <Meta label="Categories">
              <p className="text-sm leading-relaxed text-fg">
                {categoryLabels.join(" · ")}
              </p>
            </Meta>
            <Meta label="Links">
              <ProjectLinks project={project} />
            </Meta>
          </dl>
        </Reveal>
      </header>

      {/* Visual */}
      <div className="container-page mt-10">
        <Reveal>
          <ProjectVisual
            project={project}
            index={index}
            large
            className={
              project.image
                ? "aspect-[16/10] rounded-2xl border border-line"
                : "aspect-[16/9] rounded-2xl border border-line md:aspect-[21/9]"
            }
          />
        </Reveal>
      </div>

      {/* Body */}
      <div className="container-page grid gap-16 py-20 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-24">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow mb-5">
              {project.stack.length ? "Technology stack" : "Technology"}
            </p>
            {project.stack.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-3 py-1.5 text-sm"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-fg-muted">
                {statusTone(project.status) === "live"
                  ? "Stack details to be added."
                  : "To be finalised as the project develops."}
              </p>
            )}
            {project.stackNote ? (
              <p className="mt-3 text-sm text-fg-muted">{project.stackNote}</p>
            ) : null}
            {project.deployment ? (
              <p className="mt-6 text-sm">
                <span className="eyebrow mr-2">Deployed on</span>
                {project.deployment}
              </p>
            ) : null}

            <p className="eyebrow mb-5 mt-12">Technical focus</p>
            <ul className="space-y-2.5">
              {project.focus.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-fg">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-ink"
                    aria-hidden="true"
                  />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>

        <div className="space-y-20">
          <Block number="01" title="The problem">
            <p className="text-lg leading-relaxed text-fg-muted md:text-xl md:leading-relaxed">
              {project.problem}
            </p>
          </Block>

          <Block number="02" title={project.featuresLabel ?? "Key features"}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="rounded-xl border border-line bg-bg-elevated p-5 leading-relaxed text-fg"
                >
                  {f}
                </li>
              ))}
            </ul>
          </Block>

          <Block number="03" title="Challenges & technical decisions">
            <ol className="space-y-6">
              {project.decisions.map((d, i) => (
                <li key={d} className="grid grid-cols-[2.5rem_1fr] gap-2">
                  <span className="font-serif text-2xl italic leading-none text-accent-ink">
                    {i + 1}.
                  </span>
                  <p className="leading-relaxed text-fg-muted">{d}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block number="04" title="Lessons learned">
            <div className="space-y-6">
              {project.lessons.map((l) => (
                <blockquote
                  key={l}
                  className="border-l-2 border-accent pl-6 font-serif text-2xl italic leading-snug text-fg md:text-[1.7rem]"
                >
                  {l}
                </blockquote>
              ))}
            </div>
          </Block>
        </div>
      </div>

      {/* Prev / next */}
      <nav
        aria-label="More projects"
        className="container-page grid gap-4 border-t border-line py-12 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            className="group rounded-2xl border border-line p-6 transition-colors hover:border-line-strong"
          >
            <span className="eyebrow flex items-center gap-2">
              <ArrowLeft size={14} aria-hidden="true" /> Previous
            </span>
            <span className="mt-3 block text-xl font-medium tracking-tight group-hover:text-accent-ink">
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-2xl border border-line p-6 text-right transition-colors hover:border-line-strong"
          >
            <span className="eyebrow flex items-center justify-end gap-2">
              Next <ArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="mt-3 block text-xl font-medium tracking-tight group-hover:text-accent-ink">
              {next.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}

function Meta({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-bg-elevated p-6">
      <dt className="eyebrow mb-3">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Block({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section>
        <h2 className="mb-8 flex items-baseline gap-4 border-t border-line pt-5">
          <span className="font-mono text-xs text-accent-ink">{number}</span>
          <span className="text-2xl font-medium tracking-tight md:text-3xl">
            {title}
          </span>
        </h2>
        {children}
      </section>
    </Reveal>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) {
    return (
      <p className="text-sm leading-relaxed text-fg-muted">
        {project.status === "Concept" || project.status === "Experiment"
          ? "No public build — this is an early-stage exploration."
          : "Public links will be added when available."}
      </p>
    );
  }
  return (
    <ul className="space-y-2 text-sm">
      {project.liveUrl ? (
        <li>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-2 inline-flex items-center gap-1.5 py-2 font-medium text-fg hover:text-accent-ink"
          >
            {statusTone(project.status) === "live"
              ? "Visit live site"
              : "View preview build"}{" "}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      ) : null}
      {project.githubUrl ? (
        <li>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-2 inline-flex items-center gap-1.5 py-2 font-medium text-fg hover:text-accent-ink"
          >
            <GitHubIcon size={14} /> Source code
          </a>
        </li>
      ) : null}
    </ul>
  );
}
