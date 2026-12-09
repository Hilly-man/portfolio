"use client";

import { motion } from "framer-motion";
import type { ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

export type FilterId = "all" | ProjectCategory;

interface ProjectFilterProps {
  categories: { id: FilterId; label: string; count: number }[];
  active: FilterId;
  onChange: (id: FilterId) => void;
}

export function ProjectFilter({ categories, active, onChange }: ProjectFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [mask-image:linear-gradient(to_right,black_82%,transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 sm:[mask-image:none]"
    >
      {categories.map((c) => {
        const selected = c.id === active;
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={selected}
            aria-controls="project-grid"
            onClick={() => onChange(c.id)}
            className={cn(
              "relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300",
              selected ? "border-transparent text-accent-contrast" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {selected ? (
              <motion.span
                layoutId="project-filter"
                className="absolute inset-0 -z-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10 flex items-center gap-2">
              {c.label}
              <span className={cn("font-mono text-[0.68rem]", selected ? "text-accent-contrast/70" : "text-fg-subtle")}>
                {c.count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
