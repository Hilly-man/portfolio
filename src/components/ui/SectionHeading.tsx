import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "split";
  className?: string;
  id?: string;
}

/**
 * Editorial section header: numbered mono label, large title and an
 * optional description that sits beside the title on wide screens.
 */
export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "split",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <header className={cn("mb-14 md:mb-20", className)}>
      <Reveal>
        <div className="mb-8 flex items-center gap-4 border-t border-line pt-5">
          <span className="eyebrow text-accent-ink">{index}</span>
          <span className="eyebrow">{label}</span>
        </div>
      </Reveal>
      <div
        className={cn(
          "grid gap-6",
          align === "split" && Boolean(description) && "lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16",
        )}
      >
        <Reveal delay={0.05}>
          <h2 id={id} className="text-heading text-balance">
            {title}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.1}>
            <p className="max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

/** Italic serif accent used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return (
    <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-ink">
      {children}
    </em>
  );
}
