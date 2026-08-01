import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Roggers Anguzu | Software Developer",
    short_name: "Roggers Anguzu",
    description:
      "Software engineering, AI, payments, data, and intelligent digital systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#050d15",
    theme_color: "#1769e0",
    icons: [{ src: "/icon.png", sizes: "1024x1024", type: "image/png" }],
  };
}
