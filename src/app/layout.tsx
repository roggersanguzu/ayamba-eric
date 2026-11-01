import { getSiteData } from "@/lib/site-data";
import SiteMediaProvider from "@/components/site-media-provider";
﻿import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});
import "./globals.css";
import "./redesign.css";
import "./interactions.css";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description =
  "Discover Eric Ayamba’s work in community-led education, rural development and servant leadership, including Jasper Primary School in Nyairongo, Uganda.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Eric Ayamba | Education, Leadership & Community",
    template: "%s | Eric Ayamba",
  },
  description,
  keywords: [
    "Eric Ayamba",
    "Jasper Primary School",
    "Nyairongo",
    "community service",
    "education advocate",
    "rural education Uganda",
  ],
  authors: [{ name: "Eric Ayamba" }],
  creator: "Eric Ayamba",
  publisher: "Eric Ayamba",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: siteUrl,
    siteName: "Eric Ayamba",
    title: "Eric Ayamba | People. Purpose. Possibility.",
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Eric Ayamba | education, leadership and community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eric Ayamba | Education & Community",
    description,
    creator: "@ericayamba",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "education",
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#252e40",
};
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = await getSiteData();
  return (
    <html
      lang="en"
      data-theme="dark"
      className={manrope.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";const a=JSON.parse(localStorage.getItem("portfolio-accessibility")||"{}");for(const k of ["large","motion","contrast","links"])document.documentElement.setAttribute("data-access-"+k,String(a[k]===true))}catch{}`,
          }}
        />
      </head>
      <body><SiteMediaProvider media={data.media || {}}>{children}</SiteMediaProvider></body>
    </html>
  );
}
