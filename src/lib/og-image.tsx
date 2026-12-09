import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${profile.name} — ${profile.role}`;

/** Shared social preview card featuring the real portrait. */
export async function renderOgImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/og-portrait.png"));
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0a0b0a",
          color: "#edece6",
          padding: "72px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -80,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(46,84,150,0.55), rgba(10,11,10,0) 65%)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 40, height: 2, background: "#c8f53b", display: "flex" }} />
            <div style={{ fontSize: 18, letterSpacing: 3, textTransform: "uppercase", color: "#a3a59d" }}>
              Software Engineer &amp; Project Manager
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
            <div style={{ fontSize: 34, marginTop: 24, color: "#a3a59d", maxWidth: 620, lineHeight: 1.3 }}>
              Building technologies and turning ideas into reality.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#a3a59d" }}>
            <div style={{ width: 10, height: 10, borderRadius: 9999, background: "#c8f53b", display: "flex" }} />
            {profile.location}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              width: 420,
              height: 420,
              borderRadius: 9999,
              border: "1px solid rgba(237,236,230,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={portraitSrc} width={380} height={380} alt="" style={{ borderRadius: 9999 }} />
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
