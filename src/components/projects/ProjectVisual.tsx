import Image from "next/image";
import type { Project } from "@/types";
import { cn, hashString, seededRandom } from "@/lib/utils";

type Motif = "diagram" | "ledger" | "catalogue" | "network";

function motifFor(project: Project): Motif {
  if (project.categories.includes("ai")) return "network";
  if (project.categories.includes("fintech")) return "ledger";
  if (project.categories.includes("e-commerce")) return "catalogue";
  return "diagram";
}

const W = 480;
const H = 300;

/**
 * Generated, deterministic cover art for projects without screenshots.
 * Each motif hints at the project's domain without faking a UI.
 */
export function ProjectVisual({
  project,
  index,
  className,
  large = false,
}: {
  project: Project;
  index: number;
  className?: string;
  large?: boolean;
}) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden bg-surface", className)}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={large ? "(min-width: 1024px) 1100px, 100vw" : "(min-width: 1024px) 560px, 100vw"}
          className="object-cover"
        />
      </div>
    );
  }

  const motif = motifFor(project);
  const seed = hashString(project.slug);

  return (
    <div
      className={cn("relative overflow-hidden bg-surface", className)}
      role="img"
      aria-label={`Abstract illustration for ${project.title}`}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id={`g-${project.slug}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="var(--line)" strokeWidth="1" />
          </pattern>
          <radialGradient id={`r-${project.slug}`} cx="78%" cy="20%" r="70%">
            <stop offset="0%" stopColor="var(--navy-glow)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#g-${project.slug})`} />
        <rect width={W} height={H} fill={`url(#r-${project.slug})`} />
        {motif === "diagram" && <Diagram seed={seed} />}
        {motif === "ledger" && <Ledger seed={seed} />}
        {motif === "catalogue" && <Catalogue seed={seed} />}
        {motif === "network" && <Network seed={seed} />}
      </svg>

      <span
        className={cn(
          "absolute bottom-3 right-4 font-serif italic leading-none text-fg/10 select-none",
          large ? "text-[10rem]" : "text-7xl",
        )}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

const stroke = "var(--line-strong)";
const fg = "var(--fg-subtle)";
const accent = "var(--accent-ink)";

function Diagram({ seed }: { seed: number }) {
  const rand = seededRandom(seed);
  const cols = 3;
  const nodes: { x: number; y: number; w: number }[] = [];
  for (let c = 0; c < cols; c++) {
    const count = 1 + Math.floor(rand() * 3);
    for (let r = 0; r < count; r++) {
      nodes.push({
        x: 60 + c * 140,
        y: H / 2 - ((count - 1) * 64) / 2 + r * 64 - 16,
        w: 84 + Math.floor(rand() * 20),
      });
    }
  }
  const hi = Math.floor(rand() * nodes.length);
  const links: [number, number][] = [];
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => {
      if (b.x - a.x === 140 && rand() > 0.35) links.push([i, j]);
    }),
  );
  return (
    <g>
      {links.map(([i, j], k) => {
        const a = nodes[i];
        const b = nodes[j];
        const x1 = a.x + a.w;
        const y1 = a.y + 16;
        const x2 = b.x;
        const y2 = b.y + 16;
        const mx = (x1 + x2) / 2;
        return (
          <path
            key={k}
            d={`M${x1} ${y1} H${mx} V${y2} H${x2}`}
            fill="none"
            stroke={i === hi || j === hi ? accent : stroke}
            strokeWidth="1"
            strokeDasharray={i === hi || j === hi ? "0" : "3 3"}
          />
        );
      })}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={32}
            rx={6}
            fill="var(--bg-elevated)"
            stroke={i === hi ? accent : stroke}
          />
          <circle cx={n.x + 12} cy={n.y + 16} r={3} fill={i === hi ? accent : fg} />
          <rect x={n.x + 22} y={n.y + 13} width={n.w * 0.5} height={6} rx={3} fill={fg} opacity={0.5} />
        </g>
      ))}
    </g>
  );
}

function Ledger({ seed }: { seed: number }) {
  const rand = seededRandom(seed);
  const rows = 6;
  const hi = Math.floor(rand() * rows);
  return (
    <g>
      <rect x={56} y={42} width={368} height={216} rx={10} fill="var(--bg-elevated)" stroke={stroke} />
      <rect x={76} y={62} width={90} height={7} rx={3.5} fill={fg} opacity={0.7} />
      <rect x={344} y={58} width={60} height={16} rx={8} fill="none" stroke={accent} />
      {Array.from({ length: rows }).map((_, r) => {
        const y = 92 + r * 26;
        const debit = rand() > 0.5;
        const amount = 40 + rand() * 60;
        return (
          <g key={r} opacity={r === hi ? 1 : 0.75}>
            <line x1={76} x2={404} y1={y + 16} y2={y + 16} stroke="var(--line)" />
            <circle cx={84} cy={y + 4} r={4} fill="none" stroke={r === hi ? accent : fg} />
            <rect x={98} y={y + 1} width={60 + rand() * 70} height={6} rx={3} fill={fg} opacity={0.5} />
            <rect
              x={404 - amount}
              y={y + 1}
              width={amount}
              height={6}
              rx={3}
              fill={r === hi ? accent : debit ? fg : "var(--fg-muted)"}
              opacity={r === hi ? 1 : 0.6}
            />
          </g>
        );
      })}
    </g>
  );
}

function Catalogue({ seed }: { seed: number }) {
  const rand = seededRandom(seed);
  const hi = Math.floor(rand() * 6);
  return (
    <g>
      {Array.from({ length: 6 }).map((_, i) => {
        const c = i % 3;
        const r = Math.floor(i / 3);
        const x = 66 + c * 122;
        const y = 34 + r * 120;
        const shape = Math.floor(rand() * 3);
        return (
          <g key={i}>
            <rect x={x} y={y} width={106} height={108} rx={8} fill="var(--bg-elevated)" stroke={i === hi ? accent : stroke} />
            {shape === 0 && <rect x={x + 38} y={y + 14} width={30} height={52} rx={6} fill="none" stroke={fg} />}
            {shape === 1 && <rect x={x + 24} y={y + 22} width={58} height={38} rx={4} fill="none" stroke={fg} />}
            {shape === 2 && <circle cx={x + 53} cy={y + 40} r={20} fill="none" stroke={fg} />}
            <rect x={x + 12} y={y + 78} width={56} height={6} rx={3} fill={fg} opacity={0.6} />
            <rect x={x + 12} y={y + 90} width={30} height={6} rx={3} fill={i === hi ? accent : fg} opacity={i === hi ? 1 : 0.4} />
          </g>
        );
      })}
    </g>
  );
}

function Network({ seed }: { seed: number }) {
  const rand = seededRandom(seed);
  const layers = [3, 5, 5, 2];
  const pts = layers.map((n, l) =>
    Array.from({ length: n }).map((_, i) => ({
      x: 80 + l * 108,
      y: H / 2 - ((n - 1) * 44) / 2 + i * 44,
    })),
  );
  const path: number[] = layers.map((n) => Math.floor(rand() * n));
  return (
    <g>
      {pts.slice(0, -1).map((layer, l) =>
        layer.map((a, i) =>
          pts[l + 1].map((b, j) => {
            const active = path[l] === i && path[l + 1] === j;
            return (
              <line
                key={`${l}-${i}-${j}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={active ? accent : stroke}
                strokeWidth={active ? 1.5 : 0.75}
                opacity={active ? 1 : 0.7}
              />
            );
          }),
        ),
      )}
      {pts.map((layer, l) =>
        layer.map((p, i) => (
          <circle
            key={`${l}-${i}`}
            cx={p.x}
            cy={p.y}
            r={path[l] === i ? 7 : 5}
            fill="var(--bg-elevated)"
            stroke={path[l] === i ? accent : fg}
            strokeWidth={1.25}
          />
        )),
      )}
    </g>
  );
}
