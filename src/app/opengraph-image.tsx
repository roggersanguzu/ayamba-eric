import { ImageResponse } from "next/og";

export const alt =
  "Roggers Anguzu, Software Developer and Intelligent Systems Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#0b1210",
        color: "#f3f0e9",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "70px 76px",
        fontFamily: "Arial",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 99,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#c58a53",
            color: "#171d1a",
            fontWeight: 800,
          }}
        >
          RA
        </div>
        <span style={{ fontSize: 25, fontWeight: 700 }}>Roggers Anguzu</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 70,
            lineHeight: 0.98,
            letterSpacing: -4,
            fontWeight: 750,
          }}
        >
          <span>Dependable software for people</span>
          <span>doing important work.</span>
        </div>
        <div style={{ color: "#a1aaa5", fontSize: 23, marginTop: 32 }}>
          Web apps, payments, AI assistants, machine learning, and data
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
          color: "#a1aaa5",
        }}
      >
        <span>Uganda, Kenya, and worldwide</span>
        <span style={{ color: "#c58a53" }}>
          Open to contracts and collaborations
        </span>
      </div>
    </div>,
    size,
  );
}
