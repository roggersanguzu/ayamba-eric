import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/service-detail";
import { defaultSiteData } from "@/lib/defaults";
import { getServiceDetail, serviceSlug } from "@/lib/service-details";
import { getSiteData } from "@/lib/site-data";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return defaultSiteData.services.map((service) => ({
    slug: serviceSlug(service),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getSiteData();
  const service = data.services.find((item) => serviceSlug(item) === slug);
  if (!service) return { title: "Capability not found" };
  const detail = getServiceDetail(service);
  return {
    title: service.title,
    description: detail?.promise || service.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${service.title} | Roggers Anguzu`,
      description: detail?.promise || service.description,
      url: `/services/${slug}`,
      images: ["/opengraph-image"],
    },
  };
}

export default async function CapabilityPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getSiteData();
  const index = data.services.findIndex((item) => serviceSlug(item) === slug);
  if (index < 0) notFound();
  const service = data.services[index];
  const detail = getServiceDetail(service);
  if (!detail) notFound();
  const previous =
    data.services[(index - 1 + data.services.length) % data.services.length];
  const next = data.services[(index + 1) % data.services.length];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: detail.promise,
    provider: { "@type": "Person", name: data.name, email: data.email },
    areaServed: "Worldwide",
    serviceType: service.title,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ServiceDetailPage
        service={service}
        detail={detail}
        data={data}
        previous={previous}
        next={next}
      />
    </>
  );
}
