export type Project = {
  id: string;
  title: string;
  summary: string;
  description: string;
  url: string;
  repository?: string;
  image?: string;
  category: string;
  technologies: string[];
  featured: boolean;
  priority?: number;
  createdAt: string;
};

export type Service = {
  title: string;
  description: string;
  icon: string;
  capabilities: string[];
};

export type HeroSection = { title: string; body: string };
export type MediaAsset = {
  src: string;
  alt: string;
  caption: string;
  position?: string;
};
export type MediaOverrides = Record<string, MediaAsset>;

export type SiteData = {
  media?: MediaOverrides;
  profileImage?: string;
  instagram?: string;
  facebook?: string;
  name: string;
  shortName: string;
  role: string;
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  heroSections: HeroSection[];
  about: string;
  location: string;
  availability: string;
  email: string;
  ugandaPhone: string;
  kenyaPhone: string;
  whatsapp: string;
  linkedin: string;
  x: string;
  yearsExperience: string;
  projectsDelivered: string;
  sectorsServed: string;
  cvUrl: string;
  education: {
    qualification: string;
    institution: string;
    period: string;
    detail?: string;
  }[];
  services: Service[];
  skills: string[];
  projects: Project[];
  updatedAt?: string;
};
