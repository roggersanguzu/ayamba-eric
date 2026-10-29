import { ImageResponse } from "next/og";
export const alt = "Eric Ayamba | Education, Leadership & Community";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#172440",
        color: "#faf9f6",
        padding: 70,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: "Georgia",
      }}
    >
      <div style={{ fontSize: 30, display: "flex" }}>eric ayamba.</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 83,
          letterSpacing: -3,
          lineHeight: 1.1,
        }}
      >
        <span>Opportunity begins</span>
        <span style={{ color: "#c0aaff", fontStyle: "italic" }}>
          with all of us.
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 23 }}>
        Education · Leadership · Community
      </div>
    </div>,
    size,
  );
}
