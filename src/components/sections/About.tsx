import Image from "next/image";
import { profile } from "@/data/profile";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { pad } from "@/lib/utils";

const enjoys = [
  "Understanding real-world problems before proposing solutions",
  "Designing backend architectures that stay clear as they grow",
  "Building digital products people actually use",
  "Working across backend, web and mobile — one API, every screen",
  "Exploring new technologies — and knowing when not to use them",
  "Leading technical execution from scope to launch",
  "Collaborating with teams and entrepreneurs",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page py-24 md:py-36">
      <SectionHeading
        index="01"
        label="About"
        id="about-title"
        title={
          <>
            More than just <Accent>writing code.</Accent>
          </>
        }
      />

      <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <figure className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-[22rem] lg:mx-0">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--navy-glow),transparent_70%)] blur-2xl" aria-hidden="true" />
              <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-line-strong">
                <Image
                  src={profile.portrait.src}
                  alt={profile.portrait.alt}
                  fill
                  sizes="(min-width: 1024px) 352px, 80vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mx-auto mt-8 max-w-[22rem] border-t border-line pt-5 lg:mx-0">
              <p className="font-serif text-2xl italic">{profile.name}</p>
              <p className="mt-1 text-sm text-fg-muted">{profile.role} · {profile.location}</p>
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-fg-muted md:text-xl md:leading-relaxed">
              <p className="text-fg">
                I didn&apos;t get into software just to write code. I got into it because it&apos;s
                one of the most direct ways to take an idea and make it real.
              </p>
              <p>
                My work sits where engineering meets product. I start with the problem — who is
                affected, what it costs them, what would actually help — and then design the system
                that solves it. Most of my time goes into backend architecture, APIs and data
                models, but I&apos;m comfortable across the stack, from the database to the web and
                mobile interfaces a customer touches.
              </p>
              <p>
                I also manage the delivery side. As CTO and Technical Project Manager at Hexon
                Solutions, I run projects from discovery to launch — writing requirements, planning
                milestones, coordinating the work and keeping clients in the loop. That, and
                exploring my own products, has taught me to think beyond the code: about users,
                about how a business makes money, and about which trade-offs are worth making. I&apos;d rather ship something useful and improve it
                than polish something nobody needs.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="eyebrow mt-16 mb-6">What I enjoy</p>
            <ul className="border-t border-line">
              {enjoys.map((item, i) => (
                <li
                  key={item}
                  className="group flex items-baseline gap-6 border-b border-line py-4 transition-colors hover:text-fg"
                >
                  <span className="font-mono text-xs text-fg-subtle transition-colors group-hover:text-accent-ink">
                    {pad(i + 1)}
                  </span>
                  <span className="text-fg-muted transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-fg">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
