"use client";
import { useMediaAsset } from "./site-media-provider";
import Image from "next/image";
import { organizationFor } from "@/lib/organizations";
export default function OrganizationLogo({ name }: { name: string }) {
  const organization = organizationFor(name);
  const asset = useMediaAsset(`logo.${organization?.id}`);
  return (
    <span className="organization-logo" data-organization={organization?.id}>
      {asset.src ? (
        <Image
          src={asset.src}
          width={110}
          height={54}
          alt={asset.alt}
          unoptimized
        />
      ) : (
        <span className="organization-monogram" aria-label={`${name} monogram`}>
          {organization?.id === "jasper"
            ? "JPS"
            : name
                .split(/\s+/)
                .slice(0, 3)
                .map((word) => word[0])
                .join("")}
        </span>
      )}
    </span>
  );
}
