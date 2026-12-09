import { ImageResponse } from "next/og";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";
import type { Project } from "@/types";
import { statusTone } from "./utils";
import { ogSize } from "./og-image";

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

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0a0b0a",
          color: "#edece6",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -160,
            bottom: -220,
            width: 700,
            height: 700,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(46,84,150,0.45), rgba(10,11,10,0) 65%)",
            display: "flex",
          }}
        />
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
            <div style={{ fontSize: 18, letterSpacing: 3, textTransform: "uppercase", color: "#a3a59d" }}>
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
                fontSize: 18,
                letterSpacing: 2,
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
            <div style={{ fontSize: 24, marginTop: 20, color: "#a3a59d", lineHeight: 1.35 }}>
              {project.summary.length > 120 ? `${project.summary.slice(0, 117).replace(/\s+\S*$/, "")}…` : project.summary}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#a3a59d" }}>
            {profile.name} · Case study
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
              }}
            />
          </div>
        ) : null}
      </div>
    ),
    ogSize,
  );
}
