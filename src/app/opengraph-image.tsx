import { ImageResponse } from "next/og";

export const alt = "Step-Up Career | AI Data Operations, Workforce & Talent Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #090d16 0%, #0f172a 55%, #1e1b4b 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(56, 189, 248, 0.14)",
              border: "1px solid rgba(56, 189, 248, 0.35)",
              color: "#38bdf8",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Step-Up Career | India
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.15)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#34d399",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            MSME Registered | 4.9/5 Google
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            <span>Powering AI Data Operations.</span>
            <span style={{ color: "#38bdf8" }}>Connecting Talent.</span>
          </div>
          <div style={{ fontSize: 26, color: "#94a3b8", lineHeight: 1.4 }}>
            Human-in-the-loop data collection, annotation &amp; dual-pass QA alongside specialized workforce recruitment across 20+ Indian hubs.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#cbd5e1",
          }}
        >
          <div>stepup-career.in</div>
          <div style={{ display: "flex", gap: "20px", color: "#38bdf8", fontWeight: 700 }}>
            <span>AI Data Ops</span>
            <span>|</span>
            <span>Workforce Solutions</span>
            <span>|</span>
            <span>Recruitment OS</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
