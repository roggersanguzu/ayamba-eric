import Image from "next/image";
import { organizationFor } from "@/lib/organizations";
export default function OrganizationLogo({ name }: { name: string }) {
  const organization = organizationFor(name);
  return (
    <span className="organization-logo" data-organization={organization?.id}>
      {organization?.logo ? (
        <Image
          src={`/images/organizations/${organization.logo}`}
          width={110}
          height={54}
          alt={`${organization.name} logo`}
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
