import Link from "next/link";
import Image from "next/image";
import { profile } from "@/data/profile";

export default function NotFound() {
  return (
    <main id="main" className="container-page flex min-h-dvh flex-col items-start justify-center py-24">
      <Image src={profile.avatar.src} alt={profile.name} width={64} height={64} className="h-16 w-16" />
      <p className="eyebrow mt-10 text-accent-ink">404</p>
      <h1 className="text-display mt-4 max-w-3xl text-balance">
        This page <em className="font-serif font-normal italic text-accent-ink">didn&apos;t ship.</em>
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-fg-muted">
        The link may be outdated, or the page may have moved. Everything else is still here.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-contrast transition-colors hover:bg-fg hover:text-bg"
      >
        Back to the portfolio
      </Link>
    </main>
  );
}
