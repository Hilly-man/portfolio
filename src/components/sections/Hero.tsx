"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, FileText, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { getContactChannels } from "@/components/ui/SocialLinks";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const line: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, ease } },
};

const headline = [
  <>Building technologies</>,
  <>and turning ideas</>,
  <>
    into <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-ink">reality.</em>
  </>,
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[4.5rem]"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_60%_40%,black_20%,transparent_75%)]" />
        <div className="absolute right-[-10%] top-[8%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,var(--navy-glow),transparent_65%)] blur-2xl" />
        <div className="absolute left-[-15%] top-[-20%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,var(--accent-glow),transparent_65%)] opacity-60 blur-3xl" />
      </div>

      <div className="container-page grid flex-1 items-center gap-14 py-10 md:py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1">
          <motion.p variants={rise} className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-accent-ink" aria-hidden="true" />
            Software Engineer &amp; Project Manager
          </motion.p>

          <h1 id="hero-title" className="text-display mt-6 lg:text-[clamp(3.4rem,4.6vw,4.3rem)]">
            {headline.map((content, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={line} className="block">
                  {content}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={rise} className="mt-7 max-w-xl text-lg leading-relaxed text-fg md:text-xl">
            I&apos;m {profile.name} — a software engineer, product builder and technical project
            manager passionate about engineering practical solutions to real-world problems.
          </motion.p>
          <motion.p variants={rise} className="mt-4 max-w-xl leading-relaxed text-fg-muted">
            From backend systems, web and mobile applications to fintech platforms, marketplaces and
            AI-powered products, I enjoy taking ideas from conception to execution.
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-contrast transition-colors duration-300 hover:bg-fg hover:text-bg"
            >
              Explore My Work
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
            >
              <FileText size={16} aria-hidden="true" />
              View Resume
            </Link>
          </motion.div>

          <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="inline-flex items-center gap-2 text-sm text-fg-muted">
              <MapPin size={15} className="text-accent-ink" aria-hidden="true" />
              {profile.location}
            </p>
            {profile.availability.enabled ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-fg-muted">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" aria-hidden="true" />
                {profile.availability.label}
              </p>
            ) : null}
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <PortraitFrame />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="container-page group hidden items-center gap-3 pb-8 text-fg-subtle transition-colors hover:text-fg md:flex"
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-line-strong">
          <motion.span
            className="mt-2 h-2 w-0.5 rounded-full bg-accent-ink"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="eyebrow">Scroll</span>
        <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
      </motion.a>
    </section>
  );
}

/** Round SVG coordinates so server and client render identical markup. */
const round = (n: number) => Math.round(n * 1000) / 1000;

function PortraitFrame() {
  const socials = getContactChannels(18).filter((c) => c.id !== "email");
  return (
    <div className="relative aspect-square w-full max-w-[19rem] sm:max-w-[24rem] lg:max-w-[31rem]">
      {/* Orbit rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full text-line-strong"
      >
        <circle cx="200" cy="200" r="198" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <g className="origin-center animate-spin-slow">
          <circle cx="200" cy="200" r="186" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 7" />
          <circle cx="200" cy="14" r="3.5" fill="var(--accent)" />
        </g>
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          const r1 = 198;
          const r2 = i % 6 === 0 ? 190 : 194;
          return (
            <line
              key={i}
              x1={round(200 + Math.cos(a) * r1)}
              y1={round(200 + Math.sin(a) * r1)}
              x2={round(200 + Math.cos(a) * r2)}
              y2={round(200 + Math.sin(a) * r2)}
              stroke="currentColor"
              strokeWidth="0.75"
            />
          );
        })}
      </svg>

      {/* Photo */}
      <motion.div
        initial={{ clipPath: "circle(0% at 50% 50%)", scale: 1.08 }}
        animate={{ clipPath: "circle(50% at 50% 50%)", scale: 1 }}
        transition={{ duration: 1.5, ease, delay: 0.2 }}
        className="absolute inset-[7%] overflow-hidden rounded-full shadow-[0_40px_120px_-30px_var(--navy-glow)] ring-1 ring-line-strong"
      >
        <Image
          src={profile.portrait.src}
          alt={profile.portrait.alt}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 340px, 270px"
          className="object-cover"
        />
        {/* Soft light from top-left to blend the studio backdrop with the page */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgb(255_255_255/0.12),transparent_45%)]" />
      </motion.div>

      {/* Social links on the right of the portrait (only configured profiles render) */}
      {socials.length > 0 ? (
        <motion.ul
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease }}
          aria-label="Social profiles"
          className="absolute -right-3 top-[40%] flex -translate-y-1/2 flex-col gap-2.5 sm:-right-10 sm:top-1/2"
        >
          {socials.map((c) => (
            <li key={c.id}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.label} (opens in a new tab)`}
                title={c.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg-elevated/85 text-fg-muted shadow-xl backdrop-blur-md transition-colors hover:border-accent-ink hover:bg-accent hover:text-accent-contrast"
              >
                {c.icon}
              </a>
            </li>
          ))}
        </motion.ul>
      ) : null}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25, duration: 0.8, ease }}
        className="absolute -right-1 bottom-[10%] rounded-xl border border-line bg-bg-elevated/85 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-right-4"
      >
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-subtle">Focus</p>
        <p className="mt-0.5 text-sm font-medium">
          Backend <span className="text-accent-ink">·</span> Web &amp; Mobile <span className="text-accent-ink">·</span> Project Manager
        </p>
      </motion.div>
    </div>
  );
}
