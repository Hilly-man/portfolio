"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { projectCategories, projects } from "@/data/projects";
import type { ProjectCategory } from "@/types";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import {
  ProjectFilter,
  type FilterId,
} from "@/components/projects/ProjectFilter";

const INITIAL_COUNT = 6;

// Featured projects first, original order otherwise preserved.
const ordered = [...projects].sort(
  (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
);

export function FeaturedProjects() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [expanded, setExpanded] = useState(false);

  const categories = useMemo(
    () =>
      projectCategories
        .map((c) => ({
          ...c,
          count:
            c.id === "all"
              ? projects.length
              : projects.filter((p) =>
                  p.categories.includes(c.id as ProjectCategory),
                ).length,
        }))
        .filter((c) => c.count > 0),
    [],
  );

  const filtered = useMemo(
    () =>
      filter === "all"
        ? ordered
        : ordered.filter((p) => p.categories.includes(filter)),
    [filter],
  );

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hiddenCount = filtered.length - visible.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="container-page py-24 md:py-36"
    >
      <SectionHeading
        index="03"
        label="Selected Work"
        id="projects-title"
        title={
          <>
            Products <Accent>&amp; platforms.</Accent>
          </>
        }
        description="A mix of live businesses, client work, products in development and early concepts. Every project is labelled with its real status — not everything here is finished, and that's the point."
      />

      <ProjectFilter
        categories={categories}
        active={filter}
        onChange={(id) => {
          setFilter(id);
          setExpanded(false);
        }}
      />

      <motion.ul
        id="project-grid"
        layout
        className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={project}
                index={projects.indexOf(project)}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        {hiddenCount > 0 || expanded ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls="project-grid"
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            {expanded ? "Show fewer" : `Show all ${filtered.length} projects`}
            <ChevronDown
              size={16}
              className={
                expanded
                  ? "rotate-180 transition-transform"
                  : "transition-transform"
              }
            />
          </button>
        ) : null}
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-contrast"
        >
          View projects page
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
