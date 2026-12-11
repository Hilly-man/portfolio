"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Layers, Server, Wifi } from "lucide-react";
import { TechLogo } from "@/lib/tech-icons";
import { Accent } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const capabilities = [
  {
    icon: Layers,
    title: "One codebase, two platforms",
    body: "React Native and Flutter apps that ship to iOS and Android from a single codebase.",
  },
  {
    icon: Server,
    title: "Same API as the web",
    body: "Mobile clients talk to the same FastAPI and Node.js backends, so data and rules stay consistent everywhere.",
  },
  {
    icon: Wifi,
    title: "Built for real conditions",
    body: "Small screens, one-handed use and unreliable networks are design inputs, not afterthoughts.",
  },
];

/** Mobile app development highlight inside #engineering. */
export function MobileSpotlight() {
  return (
    <Reveal className="mt-16 md:mt-20">
      <div
        aria-labelledby="mobile-title"
        role="region"
        className="relative isolate overflow-hidden rounded-3xl border border-line bg-bg-elevated"
      >
        {/* Ambient glow */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_80%_at_80%_50%,black_10%,transparent_70%)]" />
          <div className="absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--navy-glow),transparent_65%)] blur-2xl" />
          <div className="absolute right-[18%] top-[20%] h-64 w-64 rounded-full bg-[radial-gradient(circle,var(--accent-glow),transparent_70%)] blur-2xl" />
        </div>

        <div className="grid items-center gap-12 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:p-14">
          {/* Copy */}
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-accent-ink" aria-hidden="true" />
              Mobile App Development
            </p>
            <h3 id="mobile-title" className="text-heading mt-5 text-balance">
              Products that fit <Accent>in a pocket.</Accent>
            </h3>
            <p className="mt-5 max-w-lg leading-relaxed text-fg-muted">
              Many of the people who use what I build reach it first on a phone. I build
              cross-platform mobile apps that sit on the same backend as the web product, so a
              feature is designed once and works on every screen.
            </p>

            <ul className="mt-9 space-y-6">
              {capabilities.map(({ icon: Icon, title, body }) => (
                <li key={title} className="group flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-bg text-accent-ink transition-colors duration-300 group-hover:border-line-strong">
                    <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium tracking-tight">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="mt-9 flex flex-wrap gap-2" aria-label="Mobile stack">
              {["React Native", "Flutter", "TypeScript", "iOS", "Android"].map((name) => (
                <li
                  key={name}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 py-1.5 pl-2.5 pr-3.5 text-[0.82rem]"
                >
                  <TechLogo name={name} size={15} />
                  {name}
                </li>
              ))}
            </ul>
          </div>

          {/* Device */}
          <PhoneMockup />
        </div>
      </div>
    </Reveal>
  );
}

/** Abstract app wireframe: illustrative only, not a specific product. */
function PhoneMockup() {
  const reduce = useReducedMotion();
  const float = reduce
    ? {}
    : { animate: { y: [0, -10, 0] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const } };

  return (
    <div aria-hidden="true" className="relative mx-auto flex h-[30rem] w-full max-w-[22rem] items-center justify-center sm:h-[34rem]">
      {/* Back device (Android-ish) */}
      <div className="absolute left-0 top-10 hidden h-[22rem] w-[11rem] rotate-[-8deg] rounded-[2rem] border border-line-strong bg-surface/80 p-2 shadow-2xl backdrop-blur-sm sm:block">
        <div className="flex h-full flex-col gap-2 rounded-[1.6rem] bg-bg p-3">
          <div className="mx-auto h-2 w-2 rounded-full bg-line-strong" />
          <div className="mt-2 h-16 rounded-xl bg-[linear-gradient(135deg,var(--navy-glow),transparent)] ring-1 ring-line" />
          {[70, 55, 80, 45].map((w) => (
            <div key={w} className="flex items-center gap-2 rounded-lg border border-line p-2">
              <span className="h-5 w-5 rounded-md bg-surface" />
              <span className="h-1.5 rounded-full bg-line-strong" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>

      {/* Front device */}
      <motion.div
        {...float}
        className="relative z-10 h-[27rem] w-[13.5rem] rounded-[2.6rem] border border-line-strong bg-fg/90 p-[0.55rem] shadow-[0_50px_120px_-30px_var(--navy-glow)] sm:h-[30rem] sm:w-[15rem] sm:translate-x-8 dark:bg-[#1c1f1c]"
      >
        <div className="relative flex h-full flex-col overflow-hidden rounded-[2.1rem] bg-bg">
          {/* Status bar + dynamic island */}
          <div className="flex items-center justify-between px-5 pt-3 text-[0.55rem] font-medium text-fg-muted">
            <span className="font-mono">9:41</span>
            <span className="absolute left-1/2 top-2 h-5 w-16 -translate-x-1/2 rounded-full bg-fg/90 dark:bg-black" />
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-3 rounded-sm bg-fg-muted" />
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-3 px-4 pb-3 pt-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <span className="block h-1.5 w-10 rounded-full bg-line-strong" />
                <span className="block h-2.5 w-24 rounded-full bg-fg/80" />
              </div>
              <span className="h-8 w-8 rounded-full bg-surface ring-1 ring-line" />
            </div>

            {/* Hero card */}
            <div className="relative overflow-hidden rounded-2xl bg-accent p-4 text-accent-contrast">
              <span className="block h-1.5 w-12 rounded-full bg-accent-contrast/40" />
              <span className="mt-3 block h-4 w-28 rounded-full bg-accent-contrast/85" />
              <div className="mt-4 flex items-end gap-1">
                {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                  <span key={i} className="w-full rounded-sm bg-accent-contrast/70" style={{ height: `${h * 0.32}px` }} />
                ))}
              </div>
              <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full border border-accent-contrast/20" />
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="flex aspect-square items-center justify-center rounded-xl border border-line bg-bg-elevated">
                  <span className={i === 0 ? "h-2.5 w-2.5 rounded-full bg-accent-ink" : "h-2.5 w-2.5 rounded-sm bg-line-strong"} />
                </span>
              ))}
            </div>

            {/* List */}
            <div className="space-y-2">
              {[78, 62].map((w, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl border border-line bg-bg-elevated p-2.5">
                  <span className="h-7 w-7 shrink-0 rounded-lg bg-surface" />
                  <div className="flex-1 space-y-1.5">
                    <span className="block h-1.5 rounded-full bg-fg/60" style={{ width: `${w}%` }} />
                    <span className="block h-1.5 w-1/3 rounded-full bg-line-strong" />
                  </div>
                  <span className="h-1.5 w-6 rounded-full bg-accent-ink/70" />
                </div>
              ))}
            </div>

            {/* Tab bar */}
            <div className="mt-auto flex items-center justify-around rounded-2xl border border-line bg-bg-elevated py-2.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={i === 0 ? "h-1.5 w-5 rounded-full bg-accent-ink" : "h-1.5 w-1.5 rounded-full bg-line-strong"} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating chips */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="absolute right-0 top-16 z-20 flex items-center gap-2 rounded-xl border border-line bg-bg-elevated/90 px-3 py-2 text-xs font-medium shadow-xl backdrop-blur-md sm:-right-4"
      >
        <TechLogo name="iOS" size={14} />
        <TechLogo name="Android" size={14} />
        iOS &amp; Android
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.55, duration: 0.7 }}
        className="absolute bottom-6 left-0 z-20 rounded-xl border border-line bg-bg-elevated/90 px-3 py-2 shadow-xl backdrop-blur-md sm:left-2"
      >
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-fg-subtle">Shared API</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium">
          <TechLogo name="React Native" size={13} />
          <TechLogo name="Flutter" size={13} />
          <span className="text-accent-ink">↔</span>
          <TechLogo name="FastAPI" size={13} />
          Web &amp; mobile
        </p>
      </motion.div>
    </div>
  );
}
