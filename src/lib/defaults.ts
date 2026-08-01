import type { SiteData } from "./types";

export const defaultSiteData: SiteData = {
  name: "Roggers Anguzu",
  shortName: "RA",
  role: "Software Developer & Linguistic Data Scientist",
  eyebrow: "Senior software engineering · East Africa",
  heroTitle: "I build software that",
  heroAccent: "solves real problems.",
  heroDescription:
    "I’m Roggers, a software developer and linguistic data scientist. I turn complex ideas into web platforms, intelligent tools, and digital services that people can use with confidence.",
  about:
    "I am a Computer Science graduate specialising in linguistic data science and natural language processing for underrepresented languages. I combine product engineering with research in knowledge graphs, multilingual language modelling, corpus development, and scalable infrastructure to build technology that works in real communities.",
  location: "Uganda · Kenya · Remote worldwide",
  availability: "Available for selected work",
  email: "anguzuroggers111@gmail.com",
  ugandaPhone: "+256786553418",
  kenyaPhone: "+254797146061",
  whatsapp: "+256786553418",
  linkedin: "https://www.linkedin.com/in/roggersanguzu/",
  x: "https://x.com/itsranguzu",
  yearsExperience: "5+",
  projectsDelivered: "30+",
  sectorsServed: "8+",
  cvUrl: "/Roggers-Anguzu-CV.pdf",
  education: [
    { qualification: "BSc Applied Computer Technology", institution: "United States International University–Africa, Nairobi", period: "Aug 2022 — Sep 2026", detail: "CGPA 3.619/4.0 · Top 5% of the 2026 class · 9-time Dean’s List · Mastercard Foundation Scholar. Final project: an ML web verification system for animal auctions in Uganda." },
    { qualification: "Computer Networks & Telecommunications Technical Training", institution: "Jesuit Refugee Service, Kampala", period: "Mar 2022 — Aug 2022", detail: "Top 2% of the 2022 class. Final project: scalable data-centre infrastructure design and performance simulation." },
  ],
  services: [
    {
      title: "Business web applications",
      description:
        "Custom, secure platforms that streamline operations and give teams a measurable advantage.",
      icon: "browser",
      capabilities: [
        "Product architecture",
        "Portals & workflows",
        "APIs & integrations",
      ],
    },
    {
      title: "Payments & commerce",
      description:
        "Reliable payment experiences for e-commerce, shops, service companies, and digital products.",
      icon: "card",
      capabilities: ["Mobile money", "Card payments", "Reconciliation"],
    },
    {
      title: "AI chatbots",
      description:
        "Useful conversational systems that support customers, qualify leads, and automate knowledge access.",
      icon: "chat",
      capabilities: [
        "Business assistants",
        "Knowledge retrieval",
        "Workflow automation",
      ],
    },
    {
      title: "Machine learning systems",
      description:
        "Intelligent tools that learn from business data and turn patterns into better decisions.",
      icon: "spark",
      capabilities: [
        "Predictive models",
        "Classification",
        "Intelligent automation",
      ],
    },
    {
      title: "Data & dashboards",
      description:
        "Clean analytics, decision-ready reporting, and dashboards that make important signals obvious.",
      icon: "chart",
      capabilities: [
        "Data analysis",
        "Executive dashboards",
        "Reporting pipelines",
      ],
    },
    {
      title: "Public & social impact",
      description:
        "Accessible digital systems for governments, schools, NGOs, and mission-driven organizations.",
      icon: "globe",
      capabilities: [
        "Citizen services",
        "Education systems",
        "Program monitoring",
      ],
    },
  ],
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Cloudinary",
    "Python",
    "Machine Learning",
    "Data Analysis",
    "REST APIs",
    "Payment APIs",
    "UI/UX Systems",
  ],
  projects: [
    { id: "arua-city-local-government", title: "Arua City Local Government", summary: "A modern digital front door for city services and civic information.", description: "A resident-focused government platform bringing departments, applications, service requests, public projects, tourism, news, and administrative workflows into one accessible experience.", url: "https://aruacitygovernment.vercel.app/", image: "/images/projects/arua-city-landing.png", category: "Digital Government", technologies: ["Next.js", "MongoDB", "Public Services"], featured: true, createdAt: "2026-07-18T00:00:00.000Z" },
    { id: "arua-smart-waste", title: "Arua Smart Waste & Drainage", summary: "Community reporting for cleaner streets and more responsive city operations.", description: "A civic reporting system that helps residents surface waste and drainage issues while giving operational teams clearer information for prioritization and response.", url: "https://aruasmartdrainage.vercel.app/", image: "/images/projects/smart-waste-landing.png", category: "Civic Technology", technologies: ["Reporting", "Mapping", "Operations"], featured: true, createdAt: "2026-07-17T00:00:00.000Z" },
    { id: "gbv-reporting-support", title: "GBV Reporting & Support System", summary: "A safety-conscious pathway to reporting, information, and support.", description: "A privacy-aware social-impact platform designed to reduce barriers to seeking help and connect people with reporting options and relevant support resources.", url: "https://gbv-reporting-support-system.vercel.app/", image: "/images/projects/gbv-support-landing.png", category: "Social Impact", technologies: ["Privacy", "Accessibility", "Support"], featured: true, createdAt: "2026-07-16T00:00:00.000Z" },
    { id: "bus-booking-system", title: "Intercity Bus Booking Platform", summary: "A direct, mobile-friendly journey from route discovery to reservation.", description: "A transport booking experience that organizes schedules, route selection, seat reservation, and trip information into a clear customer flow.", url: "https://aruabusbooking.vercel.app/", image: "/images/projects/bus-booking-landing.png", category: "Mobility", technologies: ["Booking", "Payments", "Responsive UI"], featured: true, createdAt: "2026-07-15T00:00:00.000Z" },
    { id: "electronics-business-store", title: "Electronics Business Store", summary: "A focused storefront for discovering and purchasing consumer electronics.", description: "A contemporary commerce experience designed around product clarity, effortless browsing, responsive shopping flows, and a reliable path to purchase.", url: "https://electronics-business-store.vercel.app/", image: "/images/projects/electronics-store-landing.png", category: "E-commerce", technologies: ["Storefront", "Catalog", "Commerce"], featured: true, createdAt: "2026-07-14T00:00:00.000Z" },
    { id: "chuu-auction", title: "ChuuAuction", summary: "Transparent digital livestock auctions built around trust, verification, and fair market access.", description: "ChuuAuction is a secure digital livestock auction platform enabling transparent pricing, verified ownership, and trusted transactions for smallholder farmers and buyers.", url: "https://chuu-auction-digital-livestock-mark.vercel.app/", image: "/images/projects/chuu-auction-landing.png", category: "Agricultural Technology", technologies: ["Digital Auctions", "Verified Ownership", "Secure Transactions"], featured: true, createdAt: "2026-07-18T12:00:00.000Z" },
  ].map((project) => ({ ...project, image: project.image.replace("-landing.png", "-landing.webp") })),
};
