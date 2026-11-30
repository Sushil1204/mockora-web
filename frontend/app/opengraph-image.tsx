import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

export const alt = "Mockoraa — Practise real interviews with industry experts";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const icon = await readFile(
    path.join(process.cwd(), "public", "mockoraa-icon.png"),
  );
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#081711",
        color: "#faf9f6",
        padding: "68px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -140,
          top: -180,
          width: 640,
          height: 640,
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 20,
          bottom: -220,
          width: 420,
          height: 420,
          borderRadius: 999,
          border: "1px solid rgba(253,186,116,0.16)",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <img src={iconSrc} width={82} height={64} alt="" />
        <span
          style={{
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: -1,
          }}
        >
          Mockoraa
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#fdba74",
          }}
        >
          One-to-one mock interviews
        </span>
        <span
          style={{
            marginTop: 22,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -3,
            maxWidth: 940,
          }}
        >
          Practise with a real interviewer.
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          fontSize: 24,
          color: "#b8d4c5",
        }}
      >
        <span>Experienced professionals</span>
        <span>Honest, structured feedback</span>
      </div>
    </div>,
    size,
  );
}
