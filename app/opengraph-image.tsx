import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Atharv Sinha, Senior Full-Stack Engineer. Remote from India, open to teams worldwide.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const paper = "#f5efe2";
const ink = "#1c2a31";
const pine = "#2e4a3c";
const lagoon = "#138f8a";
const sun = "#e2ae32";
const coral = "#d2603f";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "assets/og-portrait.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: paper, position: "relative" }}>
        {/* sun */}
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 610,
            width: 92,
            height: 92,
            borderRadius: 999,
            background: sun,
            display: "flex",
          }}
        />
        {/* mountains */}
        <svg width="1200" height="630" style={{ position: "absolute", top: 0, left: 0 }} viewBox="0 0 1200 630">
          <path d="M0 630V520l120-70 70 40 110-90 90 60 80-40 120 90 90-50 80 30 140-110 100 80 80-40 120 90V630z" fill="#5f84a2" fillOpacity="0.35" />
          <path d="M0 630v-60l130-60 70 30 100-60 90 50 80-30 110 70 100-40 80 30 130-90 110 70 70-30 130 70V630z" fill={pine} />
          <path d="M0 630v-26c100-24 200-24 300 0s200 24 300 0 200-24 300 0 200 24 300 0v26z" fill={lagoon} />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", padding: "70px 0 0 80px", width: 760 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, color: coral }}>ATHARV.LIFE</div>
          <div style={{ display: "flex", fontSize: 92, color: ink, marginTop: 18, fontWeight: 700, letterSpacing: -2 }}>
            Atharv Sinha
          </div>
          <div style={{ display: "flex", fontSize: 40, color: pine, marginTop: 6 }}>Senior Full-Stack Engineer</div>
          <div style={{ display: "flex", fontSize: 25, color: "#46565e", marginTop: 26 }}>
            TypeScript · React · Node.js · Python · PostgreSQL
          </div>
          <div style={{ display: "flex", fontSize: 25, color: lagoon, marginTop: 10 }}>
            Remote from India (UTC+5:30) · open to teams worldwide
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 80,
            top: 60,
            display: "flex",
            flexDirection: "column",
            background: "#fbf8f1",
            padding: 14,
            transform: "rotate(3deg)",
            boxShadow: "0 18px 40px rgba(28,42,49,0.25)",
          }}
        >
          <img alt="" src={photoSrc} width={300} height={380} style={{ objectFit: "cover" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, color: "#46565e", marginTop: 10, letterSpacing: 2 }}>
            <span>5+ YEARS</span>
            <span style={{ color: coral }}>REMOTE, WORLDWIDE</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
