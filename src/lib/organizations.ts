export type Organization = {
  id: string;
  name: string;
  logo?: string;
  url: string;
};
export const organizations: Organization[] = [
  {
    id: "google",
    name: "Google",
    logo: "google.png",
    url: "https://grow.google/certificates/data-analytics/",
  },
  {
    id: "jasper",
    name: "Jasper Primary School",
    logo: "/images/jasper.jpeg",
    url: "#jasper",
  },
  {
    id: "usiu",
    name: "USIU-Africa",
    logo: "usiu.png",
    url: "https://www.usiu.ac.ke/",
  },
  {
    id: "sciences-po",
    name: "Sciences Po",
    logo: "sciences-po.svg",
    url: "https://www.sciencespo.fr/",
  },
  {
    id: "ala",
    name: "African Leadership Academy",
    logo: "ala.webp",
    url: "https://www.africanleadershipacademy.org/",
  },
  {
    id: "fsd",
    name: "FSD Africa",
    logo: "fsd.svg",
    url: "https://fsdafrica.org/",
  },
  {
    id: "chuchu",
    name: "ChuChu Softies",
    logo: "chuchu.png",
    url: "https://chuchusofties.com/",
  },
  {
    id: "brac",
    name: "BRAC International",
    logo: "brac.svg",
    url: "https://bracinternational.org/",
  },
  {
    id: "ciyota",
    name: "CIYOTA",
    logo: "ciyota.png",
    url: "https://www.ciyota.org/",
  },
  {
    id: "asu",
    name: "Arizona State University / Baobab",
    logo: "asu.png",
    url: "https://www.asu.edu/",
  },
  {
    id: "cornerstone",
    name: "Cornerstone Development Africa",
    logo: "cornerstone.gif",
    url: "https://cdafrica.org/",
  },
  {
    id: "mastercard",
    name: "Mastercard Foundation",
    logo: "mastercard.png",
    url: "https://mastercardfdn.org/",
  },
];
export function organizationFor(name: string) {
  const text = name.toLowerCase();
  const id = text.includes("google")
    ? "google"
    : text.includes("jasper")
      ? "jasper"
      : text.includes("sciences")
        ? "sciences-po"
        : text.includes("baobab") || text.includes("arizona")
          ? "asu"
          : text.includes("mastercard")
            ? "mastercard"
            : text.includes("united states") || text.includes("usiu")
              ? "usiu"
              : text.includes("african leadership")
                ? "ala"
                : text.includes("deepening") || text.includes("fsd")
                  ? "fsd"
                  : text.includes("chuchu")
                    ? "chuchu"
                    : text.includes("brac")
                      ? "brac"
                      : text.includes("ciyota")
                        ? "ciyota"
                        : text.includes("cornerstone")
                          ? "cornerstone"
                          : undefined;
  return organizations.find((item) => item.id === id);
}
export function experienceId(organization: string, role: string) {
  return `experience-${organization}-${role}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/g, "");
}
