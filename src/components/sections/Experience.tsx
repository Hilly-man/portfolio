import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/experience";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page py-24 md:py-36">
      <SectionHeading
        index="06"
        label="Experience"
        id="experience-title"
        title={
          <>
            Where I&apos;ve <Accent>done the work.</Accent>
          </>
        }
        description="Technical leadership and project management, product development, independent engineering — and the training that started it all."
      />

      <ol className="border-t border-line">
        {experience.map((e, i) => (
          <li key={e.id} className="border-b border-line">
            <Reveal delay={i * 0.04}>
              <div className="group grid gap-6 py-10 transition-colors md:grid-cols-[1fr_1.3fr] md:gap-12 md:py-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-fg-muted">
                      {e.kind}
                    </span>
                    {e.period ? <span className="eyebrow">{e.period}</span> : null}
                  </div>
                  <h3 className="mt-5 text-2xl font-medium tracking-tight md:text-3xl">
                    {e.url ? (
                      <a
                        href={e.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-accent-ink"
                      >
                        {e.organization}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    ) : (
                      e.organization
                    )}
                  </h3>
                  <p className="mt-2 font-serif text-xl italic text-accent-ink">{e.role}</p>
                </div>
                <div>
                  <p className="max-w-xl text-lg leading-relaxed text-fg-muted">{e.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.focus.map((f) => (
                      <li key={f} className="rounded-md bg-surface px-2.5 py-1 font-mono text-[0.7rem] text-fg-muted">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
