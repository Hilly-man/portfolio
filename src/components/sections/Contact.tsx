import { ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Accent } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getContactChannels } from "@/components/ui/SocialLinks";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const channels = getContactChannels(18);

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[32rem] w-[64rem] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,var(--accent-glow),transparent)] opacity-70" />
      </div>

      <div className="container-page">
        <Reveal>
          <div className="mb-8 flex items-center gap-4 border-t border-line pt-5">
            <span className="eyebrow text-accent-ink">08</span>
            <span className="eyebrow">Contact</span>
          </div>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <Reveal delay={0.05}>
              <h2 id="contact-title" className="text-display text-balance">
                Have an idea <Accent>worth building?</Accent>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-fg-muted">
                I&apos;m always interested in meaningful engineering challenges, product
                collaborations and opportunities to build technology that makes a difference.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-12 border-t border-line">
                {channels.map((c) => (
                  <li key={c.id} className="border-b border-line">
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 py-5"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg-muted transition-colors group-hover:border-accent-ink group-hover:text-accent-ink">
                        {c.icon}
                      </span>
                      <span className="flex-1">
                        <span className="eyebrow block">{c.label}</span>
                        <span className="mt-0.5 block text-fg transition-colors group-hover:text-accent-ink">{c.value}</span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-4 border-b border-line py-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-accent-ink">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="eyebrow block">Location</span>
                    <span className="mt-0.5 block text-fg">{profile.location}</span>
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm fallbackEmail={profile.email} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
