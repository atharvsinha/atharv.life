import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Atharv Sinha — Senior Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photoData = await readFile(
    join(process.cwd(), "public/images/hero-portrait.jpg")
  );
  const photoSrc = `data:image/jpeg;base64,${photoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#030306",
          position: "relative",
        }}
      >
        {/* Ambient brand glows, matching the site's aura background */}
        <div
          style={{
            position: "absolute",
            top: -140,
            left: -100,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.38) 0%, rgba(99,102,241,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            right: 340,
            width: 460,
            height: 460,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(236,72,153,0.22) 0%, rgba(236,72,153,0) 70%)",
            display: "flex",
          }}
        />

        {/* Left: identity */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 24px 0 80px",
            width: 700,
            height: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#34d399",
                display: "flex",
              }}
            />
            <div style={{ fontSize: 22, color: "#a1a1aa", letterSpacing: 3, display: "flex" }}>
              ATHARV.LIFE
            </div>
          </div>

          <div style={{ fontSize: 78, color: "#f8fafc", display: "flex", lineHeight: 1.05 }}>
            Atharv Sinha
          </div>

          <div style={{ fontSize: 34, color: "#818cf8", marginTop: 20, display: "flex" }}>
            Senior Full-Stack Software Engineer
          </div>

          <div style={{ fontSize: 22, color: "#a1a1aa", marginTop: 24, display: "flex" }}>
            TypeScript / React · Node.js · Python · Go
          </div>
        </div>

        {/* Right: portrait */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 500,
            height: "100%",
          }}
        >
          <img
            src={photoSrc}
            width={380}
            height={480}
            style={{
              objectFit: "cover",
              borderRadius: 28,
              border: "2px solid rgba(255,255,255,0.14)",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
