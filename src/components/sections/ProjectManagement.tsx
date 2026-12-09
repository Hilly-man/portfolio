import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import {
  managementCases,
  managementIntro,
  managementSteps,
  managementStrengths,
} from "@/data/management";
import { pad } from "@/lib/utils";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ProjectManagement() {
  return (
    <section
      id="management"
      aria-labelledby="management-title"
      className="relative overflow-hidden border-y border-line bg-bg-elevated py-24 md:py-36"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
      />
      <div className="container-page relative">
        <SectionHeading
          index="05"
          label="Project Management"
          id="management-title"
          title={
            <>
              From idea to delivery, <Accent>on purpose.</Accent>
            </>
          }
          description={managementIntro.lead}
        />

        {/* Intro + strengths */}
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-5 text-accent-ink">{managementIntro.role}</p>
            <div className="space-y-5 text-lg leading-relaxed text-fg-muted md:text-xl md:leading-relaxed">
              {managementIntro.body.map((p, i) => (
                <p key={i} className={i === 0 ? "text-fg" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-line bg-bg p-6 md:p-8">
              <p className="eyebrow mb-5">What I bring</p>
              <ul className="space-y-3.5">
                {managementStrengths.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-fg">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Delivery lifecycle */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <p className="eyebrow mb-8">How I run a project</p>
          </Reveal>
          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {managementSteps.map((step, i) => (
              <li key={step.title} className="relative">
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="group relative flex h-full flex-col rounded-2xl border border-line bg-bg p-6 transition-colors duration-500 hover:border-accent-ink/50">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong font-mono text-xs text-fg transition-colors group-hover:border-accent-ink group-hover:bg-accent group-hover:text-accent-contrast">
                        {pad(i + 1)}
                      </span>
                      {i < managementSteps.length - 1 ? (
                        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-line-strong to-transparent" />
                      ) : null}
                    </div>
                    <h3 className="mt-6 text-lg font-medium tracking-tight">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.body}</p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {step.outputs.map((o) => (
                        <li key={o} className="rounded-md bg-surface px-2 py-1 font-mono text-[0.65rem] text-fg-muted">
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Where it shows up */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <p className="eyebrow mb-6">Where I&apos;ve applied it</p>
          </Reveal>
          <ul className="border-t border-line">
            {managementCases.map((c, i) => (
              <li key={c.projectSlug} className="border-b border-line">
                <Reveal delay={i * 0.04}>
                  <Link
                    href={`/projects/${c.projectSlug}`}
                    className="group grid gap-2 py-6 md:grid-cols-[3rem_1fr_1.6fr_auto] md:items-center md:gap-8"
                  >
                    <span className="font-mono text-xs text-fg-subtle">{pad(i + 1)}</span>
                    <span className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent-ink">
                      {c.title}
                    </span>
                    <span className="leading-relaxed text-fg-muted">{c.what}</span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="hidden text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink md:block"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
