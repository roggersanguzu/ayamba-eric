import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import InteractionLayer from "@/components/interaction-layer";
import BackgroundMusic from "@/components/background-music";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Roggers Anguzu | Software Developer",
    template: "%s | Roggers Anguzu",
  },
  description:
    "Senior software developer building fast web apps, payment integrations, AI chatbots, machine-learning systems, analytics, and dashboards for businesses, governments, schools, NGOs, and commerce.",
  keywords: [
    "Roggers Anguzu",
    "software developer Uganda",
    "software developer Kenya",
    "web application developer",
    "payment integration",
    "AI chatbot developer",
    "machine learning systems",
    "data analysis",
    "dashboard developer",
    "Next.js developer",
  ],
  authors: [{ name: "Roggers Anguzu", url: siteUrl }],
  creator: "Roggers Anguzu",
  publisher: "Roggers Anguzu",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: siteUrl,
    siteName: "Roggers Anguzu Portfolio",
    title: "Roggers Anguzu | Software Developer",
    description:
      "I build web apps, payment systems, AI chatbots, intelligent ML products, and decision-ready dashboards.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Roggers Anguzu, Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roggers Anguzu | Software Developer",
    description: "Dependable software for people doing important work.",
    images: ["/opengraph-image"],
    creator: "@itsranguzu",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1210" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('portfolio-theme')==='dark'){document.documentElement.dataset.theme='dark'}}catch(e){}`,
          }}
        />
      </head>
      <body><InteractionLayer/><BackgroundMusic trackUrl={process.env.NEXT_PUBLIC_BACKGROUND_MUSIC_URL}/>{children}</body>
    </html>
  );
}
