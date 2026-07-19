import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Roggers Anguzu | Software Developer",
    short_name: "Roggers Anguzu",
    description:
      "Software engineering, AI, payments, data, and intelligent digital systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1210",
    theme_color: "#c58a53",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
