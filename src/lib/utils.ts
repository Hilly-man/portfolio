import type { ProjectStatus } from "@/types";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Deterministic 32-bit hash — used to seed generated project visuals. */
export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Small seeded PRNG (mulberry32). */
export function seededRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pad(n: number, width = 2): string {
  return String(n).padStart(width, "0");
}

/** Visual tone for each project status. */
export function statusTone(status: ProjectStatus): "live" | "progress" | "idea" | "done" {
  switch (status) {
    case "Live":
      return "live";
    case "Completed":
    case "Client Project":
      return "done";
    case "In Development":
    case "Prototype":
      return "progress";
    default:
      return "idea";
  }
}

export function absoluteUrl(base: string, path = "/"): string {
  return new URL(path, base).toString();
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
