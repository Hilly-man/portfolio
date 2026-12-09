"use client";

import { useState } from "react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { WorkCard } from "./WorkCard";

export interface ProjectGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  items: { project: Project; index: number }[];
}

/** Tab bar with counts; "All" shows every group, a tab shows just that group. */
export function ProjectsBrowser({
  groups,
  total,
}: {
  groups: ProjectGroup[];
  total: number;
}) {
  const [active, setActive] = useState<string>("all");
  const tabs = [
    { id: "all", label: "All", count: total },
    ...groups.map((g) => ({ id: g.id, label: g.label, count: g.items.length })),
  ];
  const shown =
    active === "all" ? groups : groups.filter((g) => g.id === active);

  return (
    <>
      <div
        role="tablist"
        aria-label="Project groups"
        className="mt-10 inline-flex max-w-full flex-wrap gap-1 rounded-2xl border border-line bg-bg-elevated p-1.5"
      >
        {tabs.map((t) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="project-groups"
              onClick={() => setActive(t.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors md:px-5",
                selected
                  ? "bg-accent text-accent-contrast"
                  : "text-fg-muted hover:bg-surface hover:text-fg",
              )}
            >
              {t.label}
              <span
                className={cn(
                  "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[0.68rem]",
                  selected
                    ? "bg-accent-contrast/15"
                    : "bg-surface text-fg-subtle",
                )}
              >
                {t.count}
              </span>
            </button>
          );
        })}
      </div>

      <div id="project-groups" role="tabpanel">
        {shown.map((g) => (
          <section
            key={g.id}
            aria-labelledby={`${g.id}-title`}
            className="mt-16 md:mt-20"
          >
            <h2
              id={`${g.id}-title`}
              className="text-3xl font-semibold tracking-tight md:text-4xl"
            >
              {g.title}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-fg-muted">
              {g.description}
            </p>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {g.items.map(({ project, index }) => (
                <li key={project.slug}>
                  <WorkCard project={project} index={index} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
