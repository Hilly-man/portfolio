import {
  Boxes,
  Braces,
  BrainCircuit,
  Bot,
  ChartGantt,
  ClipboardList,
  CreditCard,
  FileText,
  IterationCw,
  KeyRound,
  Layers,
  Plug,
  Rocket,
  Smartphone,
  Sparkles,
  TableProperties,
  Target,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siAndroid,
  siApple,
  siFastapi,
  siFlutter,
  siGit,
  siGithub,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRender,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

/**
 * Icon for each item in `src/data/skills.ts`.
 *  - Real technologies use their official logo (Simple Icons, CC0).
 *  - Practices and concepts use a neutral line icon, so no brand is implied.
 * Add an entry here when you add a skill; unknown names fall back to no icon.
 */
export type TechIcon =
  | { kind: "brand"; icon: SimpleIcon }
  | { kind: "glyph"; icon: LucideIcon };

const brand = (icon: SimpleIcon): TechIcon => ({ kind: "brand", icon });
const glyph = (icon: LucideIcon): TechIcon => ({ kind: "glyph", icon });

export const techIcons: Record<string, TechIcon> = {
  // Languages, frameworks & platforms
  Python: brand(siPython),
  FastAPI: brand(siFastapi),
  "Node.js": brand(siNodedotjs),
  JavaScript: brand(siJavascript),
  TypeScript: brand(siTypescript),
  React: brand(siReact),
  "React Native": brand(siReact),
  Flutter: brand(siFlutter),
  iOS: brand(siApple),
  Android: brand(siAndroid),
  "Next.js": brand(siNextdotjs),
  "Tailwind CSS": brand(siTailwindcss),
  PostgreSQL: brand(siPostgresql),
  Redis: brand(siRedis),
  Git: brand(siGit),
  GitHub: brand(siGithub),
  Vercel: brand(siVercel),
  Render: brand(siRender),

  // Practices & concepts
  "REST API Development": glyph(Braces),
  "Authentication & Authorization": glyph(KeyRound),
  "Database Design": glyph(TableProperties),
  "System Design": glyph(Boxes),
  "API Architecture": glyph(Waypoints),
  "Payment Integrations": glyph(CreditCard),
  "Third-Party Integrations": glyph(Plug),
  "Software Architecture": glyph(Layers),
  "Product Development": glyph(Rocket),
  "Large Language Models": glyph(BrainCircuit),
  "AI-Powered Applications": glyph(Sparkles),
  "Workflow Automation": glyph(Workflow),
  "AI Agent Exploration": glyph(Bot),
  "Technical Project Management": glyph(ChartGantt),
  "Product Requirements": glyph(ClipboardList),
  "Agile Workflows": glyph(IterationCw),
  "Technical Documentation": glyph(FileText),
  "Product Strategy": glyph(Target),
  "Cross-Platform Development": glyph(Smartphone),
  "Mobile API Integration": glyph(Plug),
};

/** Brand colours too dark to see on the dark theme render in the text colour instead. */
function isNearBlack(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 50;
}

export function TechLogo({ name, size = 16 }: { name: string; size?: number }) {
  const entry = techIcons[name];
  if (!entry) return null;

  if (entry.kind === "glyph") {
    const Icon = entry.icon;
    return <Icon size={size} strokeWidth={1.75} className="shrink-0 text-fg-muted" aria-hidden="true" />;
  }

  const { hex, path } = entry.icon;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
      fill={isNearBlack(hex) ? "currentColor" : `#${hex}`}
    >
      <path d={path} />
    </svg>
  );
}
