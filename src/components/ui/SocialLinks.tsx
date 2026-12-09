import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon, XIcon } from "./Icons";

export interface ContactChannel {
  id: "email" | "github" | "linkedin" | "x";
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external: boolean;
}

function handleFromUrl(url: string): string {
  try {
    const { hostname, pathname } = new URL(url);
    const path = pathname.replace(/\/$/, "");
    return `${hostname.replace(/^www\./, "")}${path}`;
  } catch {
    return url;
  }
}

/** Only channels that are actually configured in `profile.ts`. */
export function getContactChannels(iconSize = 18): ContactChannel[] {
  const channels: ContactChannel[] = [];
  if (profile.email) {
    channels.push({
      id: "email",
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail size={iconSize} aria-hidden="true" />,
      external: false,
    });
  }
  if (profile.social.github) {
    channels.push({
      id: "github",
      label: "GitHub",
      value: handleFromUrl(profile.social.github),
      href: profile.social.github,
      icon: <GitHubIcon size={iconSize} />,
      external: true,
    });
  }
  if (profile.social.linkedin) {
    channels.push({
      id: "linkedin",
      label: "LinkedIn",
      value: handleFromUrl(profile.social.linkedin),
      href: profile.social.linkedin,
      icon: <LinkedInIcon size={iconSize} />,
      external: true,
    });
  }
  if (profile.social.x) {
    channels.push({
      id: "x",
      label: "X",
      value: handleFromUrl(profile.social.x),
      href: profile.social.x,
      icon: <XIcon size={iconSize} />,
      external: true,
    });
  }
  return channels;
}

/** Row of icon buttons. Renders nothing if no channels are configured. */
export function SocialIconRow({ className }: { className?: string }) {
  const channels = getContactChannels(16);
  if (channels.length === 0) return null;
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {channels.map((c) => (
        <li key={c.id}>
          <a
            href={c.href}
            aria-label={c.label}
            title={c.label}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg-muted transition-colors hover:border-fg hover:text-fg"
          >
            {c.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
