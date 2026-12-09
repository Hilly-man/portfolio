import type { ProjectStatus } from "@/types";
import { cn, statusTone } from "@/lib/utils";

const toneStyles = {
  live: "text-accent-ink border-accent-ink/40",
  done: "text-fg border-line-strong",
  progress: "text-fg border-line-strong",
  idea: "text-fg-muted border-line",
} as const;

const dotStyles = {
  live: "bg-accent animate-pulse-dot",
  done: "bg-fg",
  progress: "bg-transparent border border-fg [background:conic-gradient(var(--fg)_0_50%,transparent_50%_100%)]",
  idea: "bg-transparent border border-fg-subtle border-dashed",
} as const;

export function StatusBadge({
  status,
  note,
  className,
}: {
  status: ProjectStatus;
  note?: string;
  className?: string;
}) {
  const tone = statusTone(status);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em]",
        toneStyles[tone],
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotStyles[tone])} aria-hidden="true" />
      {status}
      {note ? <span className="normal-case tracking-normal text-fg-subtle">· {note}</span> : null}
    </span>
  );
}
