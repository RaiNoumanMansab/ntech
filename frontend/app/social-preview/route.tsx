import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(135deg,#19121d,#462c42)", color: "#f9eee1", padding: "56px" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", border: "1px solid #956e70", borderRadius: 30, padding: "60px", background: "radial-gradient(circle at 100% 0%,#6b4558,#261b2a 75%)" }}>
          <div style={{ display: "flex", width: 90, height: 5, borderRadius: 4, background: "#efd3a5", marginBottom: 32 }} />
          <div style={{ display: "flex", fontSize: 74, fontWeight: 700, letterSpacing: "-3px" }}>
            Soft Hill <span style={{ color: "#efd3a5", marginLeft: 18 }}>Technology</span>
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#e5d2df" }}>
            Custom software, integrations and AI automation
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
