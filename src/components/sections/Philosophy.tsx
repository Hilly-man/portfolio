import { principles } from "@/data/skills";
import { pad } from "@/lib/utils";
import { Accent } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Philosophy() {
  return (
    <div className="mt-32 md:mt-44">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-accent-ink" aria-hidden="true" />
            Philosophy
          </p>
          <h3 className="text-heading text-balance">
            How I think about <Accent>building software.</Accent>
          </h3>
          <p className="mt-6 max-w-sm leading-relaxed text-fg-muted">
            Six principles I come back to — whether I&apos;m designing an API, scoping a product or
            deciding what not to build.
          </p>
        </Reveal>

        <ol className="border-t border-line">
          {principles.map((p, i) => (
            <li key={p.title} className="border-b border-line">
              <Reveal delay={0.03 * i}>
                <div className="group grid gap-4 py-8 sm:grid-cols-[4.5rem_1fr] md:py-10">
                  <span className="font-serif text-4xl italic leading-none text-fg-subtle transition-colors duration-500 group-hover:text-accent-ink">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h4 className="text-xl font-medium tracking-tight md:text-2xl">{p.title}</h4>
                    <p className="mt-3 max-w-xl leading-relaxed text-fg-muted">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
