import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";
import { GITHUB_PATH, LINKEDIN_PATH, X_PATH } from "@/components/ui/Icons";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${profile.name} — ${profile.role}`;

/** Site palette (dark theme) — kept in step with globals.css. */
export const og = {
  bg: "#0a0b0a",
  fg: "#edece6",
  muted: "#a3a59d",
  subtle: "#6f716b",
  line: "rgba(237,236,230,0.14)",
  accent: "#c8f53b",
  navy: "rgba(46,84,150,0.55)",
};

const fontDir = join(process.cwd(), "src/assets/fonts");

/** The site's own typefaces (Geist, Geist Mono, Instrument Serif) for satori. */
export async function loadOgFonts() {
  const [regular, semibold, mono, serif] = await Promise.all(
    ["Geist-Regular.ttf", "Geist-SemiBold.ttf", "GeistMono-Medium.ttf", "InstrumentSerif-Italic.ttf"].map((f) =>
      readFile(join(fontDir, f)),
    ),
  );
  return [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 500 as const, style: "normal" as const },
    { name: "Instrument Serif", data: serif, weight: 400 as const, style: "italic" as const },
  ];
}

/** Faint grid + glows, mirroring the hero's ambient background. */
export function OgBackdrop() {
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage: `linear-gradient(${og.line} 1px, transparent 1px), linear-gradient(90deg, ${og.line} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          opacity: 0.45,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage: `radial-gradient(ellipse 75% 75% at 62% 45%, rgba(10,11,10,0) 15%, ${og.bg} 78%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -160,
          top: -120,
          width: 860,
          height: 860,
          display: "flex",
          backgroundImage: `radial-gradient(circle, ${og.navy}, rgba(10,11,10,0) 62%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -260,
          top: -320,
          width: 720,
          height: 720,
          display: "flex",
          backgroundImage: "radial-gradient(circle, rgba(200,245,59,0.16), rgba(10,11,10,0) 62%)",
        }}
      />
    </>
  );
}

/** The site logo (portrait in the accent ring), as used in the navbar. */
export async function loadOgLogo() {
  const logo = await readFile(join(process.cwd(), "public/images/logo.png"));
  return `data:image/png;base64,${logo.toString("base64")}`;
}

export function OgLogo({ src, size = 48 }: { src: string; size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} width={size} height={size} alt="" />;
}

function Rings({ size }: { size: number }) {
  const ticks = Array.from({ length: 24 }).map((_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r2 = i % 6 === 0 ? 190 : 194;
    return (
      <line
        key={i}
        x1={200 + Math.cos(a) * 198}
        y1={200 + Math.sin(a) * 198}
        x2={200 + Math.cos(a) * r2}
        y2={200 + Math.sin(a) * r2}
        stroke="rgba(237,236,230,0.28)"
        strokeWidth="0.75"
      />
    );
  });
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{ position: "absolute", left: 0, top: 0 }}>
      <circle cx="200" cy="200" r="198" fill="none" stroke="rgba(237,236,230,0.28)" strokeWidth="0.75" />
      <circle
        cx="200"
        cy="200"
        r="186"
        fill="none"
        stroke="rgba(237,236,230,0.28)"
        strokeWidth="0.75"
        strokeDasharray="2 7"
      />
      <circle cx="331.5" cy="68.5" r="4" fill={og.accent} />
      {ticks}
    </svg>
  );
}

/** Home / default social preview — the hero, as a card. */
export async function renderOgImage() {
  const [portrait, fonts, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/images/og-portrait.png")),
    loadOgFonts(),
    loadOgLogo(),
  ]);
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;
  const frame = 430;
  const photo = Math.round(frame * 0.86);
  const socials = [GITHUB_PATH, LINKEDIN_PATH, X_PATH];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: og.bg,
          color: og.fg,
          position: "relative",
          fontFamily: "Geist",
        }}
      >
        <OgBackdrop />

        {/* Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "56px 0 56px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <OgLogo src={logo} />
            <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: -0.4 }}>{profile.name}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: "Geist Mono",
                fontSize: 17,
                letterSpacing: 3.4,
                textTransform: "uppercase",
                color: og.muted,
              }}
            >
              <div style={{ width: 36, height: 2, background: og.accent, display: "flex" }} />
              Software Engineer &amp; Project Manager
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 26,
                fontSize: 64,
                fontWeight: 600,
                letterSpacing: -2.6,
                lineHeight: 1.04,
              }}
            >
              <div style={{ display: "flex" }}>Building technologies</div>
              <div style={{ display: "flex" }}>and turning ideas</div>
              <div style={{ display: "flex", alignItems: "baseline" }}>
                into
                <span
                  style={{
                    fontFamily: "Instrument Serif",
                    fontStyle: "italic",
                    fontWeight: 400,
                    letterSpacing: -1.2,
                    color: og.accent,
                    marginLeft: 18,
                    fontSize: 74,
                  }}
                >
                  reality.
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 21, color: og.muted }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 9, height: 9, borderRadius: 9999, background: og.accent, display: "flex" }} />
              {profile.location}
            </div>
            <div style={{ display: "flex", width: 1, height: 22, background: og.line }} />
            <div style={{ display: "flex" }}>Backend · Full-Stack · Project Manager</div>
          </div>
        </div>

        {/* Portrait */}
        <div style={{ display: "flex", alignItems: "center", paddingRight: 64, paddingLeft: 12 }}>
          <div style={{ position: "relative", width: frame, height: frame, display: "flex" }}>
            <Rings size={frame} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portraitSrc}
              width={photo}
              height={photo}
              alt=""
              style={{
                position: "absolute",
                left: (frame - photo) / 2,
                top: (frame - photo) / 2,
                borderRadius: 9999,
                border: "1px solid rgba(237,236,230,0.22)",
                boxShadow: "0 40px 120px -30px rgba(46,84,150,0.9)",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -30,
                top: frame / 2 - 92,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {socials.map((d) => (
                <div
                  key={d.slice(0, 12)}
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 9999,
                    background: "rgba(20,21,19,0.92)",
                    border: `1px solid ${og.line}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width={20} height={20} viewBox="0 0 24 24" fill={og.fg}>
                    <path d={d} />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
