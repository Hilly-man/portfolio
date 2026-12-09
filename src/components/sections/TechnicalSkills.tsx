import { Database, LayoutTemplate, Server, Smartphone, Sparkles, SquareKanban, Workflow } from "lucide-react";
import { skillGroups } from "@/data/skills";
import type { SkillGroup } from "@/types";
import { TechLogo } from "@/lib/tech-icons";
import { cn, pad } from "@/lib/utils";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<SkillGroup["icon"], typeof Server> = {
  server: Server,
  layout: LayoutTemplate,
  smartphone: Smartphone,
  database: Database,
  workflow: Workflow,
  sparkles: Sparkles,
  kanban: SquareKanban,
};

// Headline logos shown above the grouped cards.
const coreStack = [
  "Python",
  "TypeScript",
  "JavaScript",
  "FastAPI",
  "Node.js",
  "React",
  "Next.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Redis",
];

// Bento spans for a 6-column grid on large screens (7 groups).
const spans = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function TechnicalSkills() {
  return (
    <div>
      <SectionHeading
        index="04"
        label="Engineering"
        id="engineering-title"
        title={
          <>
            The tools I <Accent>build with.</Accent>
          </>
        }
        description="Grouped by where they fit in a product. No percentage bars — just the technologies and practices I use to take ideas from specification to production."
      />

      <Reveal>
        <div className="mb-10 rounded-2xl border border-line bg-bg-elevated px-5 py-6 md:px-8">
          <p className="eyebrow mb-5">Core stack</p>
          <ul className="grid grid-cols-5 gap-x-2 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-10">
            {coreStack.map((name) => (
              <li key={name} className="group/logo flex flex-col items-center gap-2.5 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl border border-line bg-bg text-fg transition-[transform,border-color] duration-300 group-hover/logo:-translate-y-1 group-hover/logo:border-line-strong">
                  <TechLogo name={name} size={26} />
                </span>
                <span className="text-[0.65rem] leading-tight text-fg-muted transition-colors group-hover/logo:text-fg sm:text-xs">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <li key={group.id} className={cn(spans[i % spans.length])}>
              <Reveal delay={(i % 3) * 0.05} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-bg-elevated p-6 transition-colors duration-500 hover:border-line-strong md:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,var(--accent-glow),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-accent-ink">
                      <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-fg-subtle">{pad(i + 1)}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-medium tracking-tight">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{group.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/40 py-1.5 pl-2.5 pr-3.5 text-[0.82rem] text-fg transition-colors hover:border-line-strong hover:bg-surface"
                      >
                        <TechLogo name={item} size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
