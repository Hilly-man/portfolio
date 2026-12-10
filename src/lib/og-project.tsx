import { ImageResponse } from "next/og";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";
import type { Project } from "@/types";
import { statusTone } from "./utils";
import { loadOgFonts, OgBackdrop, loadOgLogo, OgLogo, ogSize } from "./og-image";

/**
 * Social preview card for a project case study: title, domain, status and,
 * when available, the real site screenshot (JPEG copy in /public/projects/og,
 * generated from the .webp screenshot so the card renderer can read it).
 */
export async function renderProjectOgImage(project: Project) {
  let shot: string | null = null;
  if (project.image) {
    const name = project.image.src.split("/").pop()!.replace(/\.\w+$/, ".jpg");
    const file = join(process.cwd(), "public/projects/og", name);
    if (existsSync(file)) shot = `data:image/jpeg;base64,${(await readFile(file)).toString("base64")}`;
  }
  const live = statusTone(project.status) === "live";
  const [fonts, logo] = await Promise.all([loadOgFonts(), loadOgLogo()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0a0b0a",
          color: "#edece6",
          fontFamily: "Geist",
          position: "relative",
        }}
      >
        <OgBackdrop />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 56px 64px 72px",
            width: shot ? 560 : "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 36, height: 2, background: "#c8f53b", display: "flex" }} />
            <div style={{ fontFamily: "Geist Mono", fontSize: 17, letterSpacing: 3.4, textTransform: "uppercase", color: "#a3a59d" }}>
              {project.domain}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                alignItems: "center",
                gap: 10,
                border: `1px solid ${live ? "rgba(200,245,59,0.5)" : "rgba(237,236,230,0.25)"}`,
                color: live ? "#c8f53b" : "#edece6",
                borderRadius: 9999,
                padding: "6px 16px",
                fontFamily: "Geist Mono",
                fontSize: 16,
                letterSpacing: 2.4,
                textTransform: "uppercase",
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 9999,
                  background: live ? "#c8f53b" : "transparent",
                  border: live ? "none" : "1px solid #edece6",
                  display: "flex",
                }}
              />
              {project.status}
            </div>
            <div
              style={{
                fontSize: project.title.length > 20 ? 58 : 72,
                fontWeight: 600,
                letterSpacing: -2,
                lineHeight: 1.05,
                marginTop: 24,
              }}
            >
              {project.title}
            </div>
            <div style={{ display: "flex", fontSize: 24, marginTop: 20, color: "#a3a59d", lineHeight: 1.35, maxWidth: 860 }}>
              {project.summary.length > 120 ? `${project.summary.slice(0, 117).replace(/\s+\S*$/, "")}…` : project.summary}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 21, color: "#a3a59d" }}>
            <OgLogo src={logo} size={44} />
            <span style={{ color: "#edece6", fontWeight: 600 }}>{profile.name}</span>
            <span>· Case study</span>
          </div>
        </div>
        {shot ? (
          <div style={{ display: "flex", alignItems: "center", paddingRight: 56, flex: 1 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shot}
              width={584}
              height={365}
              alt=""
              style={{
                borderRadius: 18,
                border: "1px solid rgba(237,236,230,0.18)",
                objectFit: "cover",
                boxShadow: "0 40px 120px -30px rgba(46,84,150,0.9)",
              }}
            />
          </div>
        ) : null}
      </div>
    ),
    { ...ogSize, fonts },
  );
}
