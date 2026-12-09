import Image from "next/image";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { getBuildYear } from "@/lib/build-info";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { getContactChannels } from "@/components/ui/SocialLinks";

export async function Footer({ onHome = true }: { onHome?: boolean }) {
  const buildYear = await getBuildYear();
  const channels = getContactChannels(15);

  return (
    <footer className="relative mt-10 border-t border-line">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-line-strong ring-offset-2 ring-offset-bg">
                <Image src={profile.avatar.src} alt={profile.avatar.alt} fill sizes="56px" className="object-cover" />
              </span>
              <div>
                <p className="text-lg font-medium tracking-tight">{profile.name}</p>
                <p className="text-sm text-fg-muted">{profile.role}</p>
              </div>
            </div>
            <p className="mt-8 max-w-sm font-serif text-2xl italic leading-snug text-fg">
              Designed with intention. Built with curiosity.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={onHome ? `#${item.id}` : `/#${item.id}`}
                    className="text-fg-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/resume" className="text-fg-muted transition-colors hover:text-fg">
                  Resume
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-5">Elsewhere</p>
            {channels.length > 0 ? (
              <ul className="space-y-3 text-sm">
                {channels.map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="-my-2 inline-flex items-center gap-2.5 py-2 text-fg-muted transition-colors hover:text-fg"
                    >
                      {c.icon}
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <a
                href={onHome ? "#contact" : "/#contact"}
                className="text-sm text-fg-muted transition-colors hover:text-fg"
              >
                Get in touch via the contact form →
              </a>
            )}
            <p className="mt-6 text-sm text-fg-subtle">{profile.location}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear buildYear={buildYear} /> {profile.name}. All rights reserved.
          </p>
          <p>{profile.role}</p>
        </div>
      </div>
    </footer>
  );
}
