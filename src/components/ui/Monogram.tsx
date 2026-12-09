import { cn } from "@/lib/utils";

/** Minimal "HE" monogram — two letterforms sharing a single vertical stroke. */
export function Monogram({ className, title = "HE" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={title}
      className={cn("h-10 w-10", className)}
    >
      <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
      {/* H */}
      <path d="M12 14v20M12 24h11M23 14v20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" fill="none" />
      {/* E — shares the H's right stem */}
      <path d="M23 14h13M23 24h10M23 34h13" stroke="var(--accent-ink)" strokeWidth="2.6" strokeLinecap="square" fill="none" />
    </svg>
  );
}
