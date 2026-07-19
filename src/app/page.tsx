import Portfolio from "@/components/portfolio";
import { getSiteData } from "@/lib/site-data";

export default async function Home() {
  const data = await getSiteData();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.name,
    jobTitle: data.role,
    description: data.heroDescription,
    email: `mailto:${data.email}`,
    telephone: data.ugandaPhone,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    sameAs: [data.linkedin, data.x],
    knowsAbout: data.skills,
    address: { "@type": "PostalAddress", addressRegion: "East Africa" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Portfolio data={data} />
    </>
  );
}
