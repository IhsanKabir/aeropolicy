import { ImageResponse } from "next/og";

export const alt = "FareDecode — Airline Policies, Airport Taxes & Fare Rules";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 72, marginBottom: 8, display: "flex" }}>✈</div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            display: "flex",
          }}
        >
          FareDecode
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#94a3b8",
            marginTop: 16,
            display: "flex",
          }}
        >
          Airline Policies · Airport Taxes · Fare Rules
        </div>
      </div>
    ),
    { ...size }
  );
}
