import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Eric Ayamba | Community & Education",
    short_name: "Eric Ayamba",
    description:
      "People. Purpose. Possibility. Education and community initiatives by Eric Ayamba.",
    start_url: "/",
    display: "standalone",
    background_color: "#252e40",
    theme_color: "#252e40",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
