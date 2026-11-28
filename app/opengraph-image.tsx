import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Capergo, ergothérapie à Chicoutimi. Cap vers vos occupations.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/logo-icon.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#fcfdf9",
          padding: "0 90px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 700,
            height: 700,
            borderRadius: 9999,
            border: "90px solid #eef3e3",
          }}
        />
        <img src={logoSrc} width={220} height={250} alt="" />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 60 }}>
          <div style={{ display: "flex", fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            <span style={{ color: "#4d4d4d" }}>cap</span>
            <span style={{ color: "#7fa836" }}>ergo</span>
          </div>
          <div style={{ fontSize: 40, color: "#4d4d4d", marginTop: 24 }}>Ergothérapie à Chicoutimi</div>
          <div style={{ fontSize: 28, color: "#5b7c1e", marginTop: 12, textTransform: "uppercase", letterSpacing: 3 }}>
            Cap vers vos occupations
          </div>
        </div>
      </div>
    ),
    size,
  );
}
