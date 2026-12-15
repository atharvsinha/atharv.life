import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Atharv Sinha, senior full-stack engineer, remote from India, open to teams worldwide.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const paper = "#e9ecdb";
const sky = "#cfe1dc";
const ink = "#262b1d";
const inkSoft = "#4f5641";
const ochre = "#d9a431";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "assets/og-portrait.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const serif = await readFile(join(process.cwd(), "assets/YoungSerif-Regular.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: `radial-gradient(70% 70% at 90% 0%, ${sky}, ${paper} 70%)`,
          fontFamily: "Young Serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 80px", width: 760 }}>
          <div style={{ display: "flex", fontSize: 96, color: ink, lineHeight: 1 }}>Atharv Sinha</div>
          <div style={{ display: "flex", fontSize: 40, color: inkSoft, marginTop: 18 }}>Senior full-stack engineer</div>
          <div style={{ display: "flex", position: "relative", marginTop: 44, fontSize: 34, color: ink }}>
            <div
              style={{
                position: "absolute",
                left: -6,
                right: -10,
                bottom: 2,
                height: 16,
                background: ochre,
                opacity: 0.6,
                borderRadius: 8,
                transform: "rotate(-1deg)",
              }}
            />
            <span style={{ position: "relative" }}>2.9s to 0.4s p50 on recommendations</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: inkSoft, marginTop: 30 }}>
            TypeScript, Node.js, React, PostgreSQL. Remote from India, open to teams worldwide.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 440 }}>
          <img alt="" src={photoSrc} width={320} height={420} style={{ objectFit: "cover", borderRadius: 10 }} />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Young Serif", data: serif, style: "normal", weight: 400 }] },
  );
}
