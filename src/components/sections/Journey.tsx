"use client";

import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/data/journey";
import type { JourneyMilestone } from "@/types";
import { cn } from "@/lib/utils";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative overflow-x-clip py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          index="02"
          label="Journey"
          id="journey-title"
          title={
            <>
              From learning to <Accent>building.</Accent>
            </>
          }
          description="Not a list of job titles — a sequence of chapters. Each one changed how I think about software and what it's for."
        />

        <ol ref={listRef} className="relative">
          {/* Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[11px] top-0 w-px bg-line md:left-1/2 md:-translate-x-1/2"
          >
            <motion.div
              style={{ scaleY: progress }}
              className="h-full w-full origin-top bg-gradient-to-b from-accent-ink via-accent-ink to-accent-ink/30"
            />
          </div>

          {journey.map((m, i) => (
            <Milestone key={m.id} milestone={m} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Milestone({ milestone: m, index }: { milestone: JourneyMilestone; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const right = index % 2 === 1;

  return (
    <li ref={ref} className="relative grid pb-16 pl-12 last:pb-0 md:grid-cols-2 md:gap-20 md:pl-0 md:pb-24">
      {/* Node */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-0 top-1.5 flex h-[23px] w-[23px] items-center justify-center rounded-full border bg-bg transition-colors duration-500 md:left-1/2 md:-translate-x-1/2",
          inView || m.upcoming ? "border-accent-ink" : "border-line-strong",
        )}
      >
        <span
          className={cn(
            "h-2 w-2 rounded-full transition-all duration-500",
            m.upcoming ? "animate-pulse-dot bg-accent" : inView ? "scale-100 bg-accent-ink" : "scale-50 bg-fg-subtle",
          )}
        />
      </span>

      <motion.div
        initial={{ opacity: 0, x: right ? 24 : -24 }}
        animate={seen ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(right ? "md:col-start-2" : "md:col-start-1 md:text-right")}
      >
        <div className={cn("flex items-baseline gap-4", !right && "md:flex-row-reverse")}>
          <span
            className={cn(
              "font-serif text-5xl italic leading-none transition-colors duration-500 md:text-6xl",
              inView || m.upcoming ? "text-accent-ink" : "text-fg-subtle",
            )}
          >
            {m.chapter}
          </span>
          {m.period ? <span className="eyebrow">{m.period}</span> : null}
          {m.upcoming ? <span className="eyebrow text-accent-ink">In progress</span> : null}
        </div>
        <h3 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">{m.title}</h3>
        <p
          className={cn(
            "mt-4 max-w-md leading-relaxed text-fg-muted",
            !right && "md:ml-auto",
          )}
        >
          {m.description}
        </p>
        <ul className={cn("mt-5 flex flex-wrap gap-2", !right && "md:justify-end")}>
          {m.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-fg-muted"
            >
              {h}
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}
