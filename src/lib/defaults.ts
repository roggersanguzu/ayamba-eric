import { heroBiography } from "./hero-biography";
import type { SiteData } from "./types";
export const sources = {
  launch:
    "https://www.usiu.ac.ke/mastercard-foundation-scholars-launch-jasper-primary-school-to-transform-rural-education-in-uganda/",
  impact:
    "https://www.usiu.ac.ke/international-day-of-education-how-eric-ayamba-is-transforming-education-in-rural-uganda/",
  giveback:
    "https://www.usiu.ac.ke/wp-content/uploads/2025/06/Scholars-Giveback-Projects.pdf",
  profile: "https://www.linkedin.com/in/ericayamba",
};
export const defaultSiteData: SiteData = {
  name: "Eric Ayamba",
  shortName: "EA",
  role: "Education advocate & community changemaker",
  eyebrow: "Rooted in community. Driven by possibility.",
  heroTitle: "Opportunity begins",
  heroAccent: "with all of us.",
  heroSections: heroBiography,
  heroDescription:
    "I’m Eric Ayamba. I bring people, education and ideas together to help rural communities build a more inclusive future.",
  about:
    "My work connects community-led education, financial knowledge and servant leadership. As a co-founder of Jasper Primary School in Nyairongo, Uganda, I work alongside a team committed to opening doors for children whose potential deserves a place to grow. My journey also includes teaching, scholar representation and a continuing interest in economic policy.",
  location: "Uganda · Connected across borders",
  availability: "Open to meaningful collaborations",
  email: "ayambaeric86@gmail.com",
  ugandaPhone: "",
  kenyaPhone: "+254711567652",
  whatsapp: "+254711567652",
  linkedin: sources.profile,
  x: "https://x.com/ericayamba",
  instagram: "https://www.instagram.com/ayamba2020/",
  facebook: "https://www.facebook.com/share/19hYeSbpJN/?mibextid=wwXIfr",
  profileImage: "/images/eric-profile.webp",
  yearsExperience: "521",
  projectsDelivered: "109",
  sectorsServed: "2025",
  cvUrl: "",
  education: [
    {
      qualification: "Master’s in International Economic Policy",
      institution: "Sciences Po, France",
      period: "2026 – 2028",
      detail:
        "Mastercard Foundation Scholar. Programme and dates listed on Eric’s public profile; studies in progress.",
    },
    {
      qualification: "BSc in Finance",
      institution: "United States International University–Africa",
      period: "2021 – 2025",
      detail:
        "Summa Cum Laude. Eric’s public profile records a 3.924/4.00 CGPA and the 2025 Top Student Award in Finance.",
    },
    {
      qualification: "Economics for a Better World · Summer School",
      institution: "Sciences Po, France",
      period: "2022",
      detail:
        "A short course exploring development, health and environmental economics, alongside transformative leadership and entrepreneurship.",
    },
    {
      qualification: "Secondary education",
      institution: "Cornerstone Leadership Academy",
      period: "2018 – 2019",
      detail:
        "Publicly documented school service includes responsibility for the school store. Qualification details await confirmation.",
    },
  ],
  services: [],
  skills: [
    "Community engagement",
    "Education advocacy",
    "Programme coordination",
    "Financial analysis",
    "Servant leadership",
    "Youth mentorship",
    "Public speaking",
    "Partnership building",
  ],
  projects: [
    {
      id: "jasper-boarding-initiative",
      title: "A Safe Place to Learn",
      summary:
        "Preparing the next chapter for Jasper's Primary Seven learners.",
      description:
        "Eric's September 2026 fundraising campaign proposes a dormitory for the school's first Primary Seven boarding cohort in 2027. The appeal describes planned accommodation, study space and a matron's room. This is an ongoing fundraising initiative, not a completed building.",
      url: "https://www.gofundme.com/f/help-us-build-a-dormitory-for-learners-at-jasper-primary-sch",
      category: "Education",
      technologies: ["Jasper initiative", "Fundraising", "Planned for 2027"],
      featured: false,
      createdAt: "2026-09-27T00:00:00Z",
    },
    {
      id: "scholars-council",
      title: "Scholars' Council Representation",
      summary: "A voice for scholars, a commitment to shared progress.",
      description:
        "USIU-Africa's February 2023 newsletter identifies Eric as its Mastercard Foundation Scholar Council Representative at the biannual council meeting. This service placed him alongside scholar leaders from partner institutions to represent student perspectives.",
      url: "https://erepo.usiu.ac.ke/bitstream/handle/11732/7244/Campus%20This%20Week%20-%20February%2017.pdf?isAllowed=y&sequence=1",
      category: "Leadership",
      technologies: ["Scholar representation", "USIU-Africa", "2023"],
      featured: false,
      createdAt: "2023-02-10T00:00:00Z",
    },
    {
      id: "baobab-ambassador",
      title: "Baobab Community",
      summary: "Connecting young leaders with opportunities to grow.",
      description:
        "The Baobab ambassador directory lists Eric among its community ambassadors, with interests in public speaking, data analysis and entrepreneurship. This community connects participants and alumni of Mastercard Foundation programmes.",
      url: "https://sites.google.com/baobabplatform.org/meet-the-baobab-ambassadors/home",
      category: "Leadership",
      technologies: ["Ambassador community", "Youth leadership", "Networking"],
      featured: false,
      createdAt: "2023-01-01T00:00:00Z",
    },

    {
      id: "jasper-primary-school",
      title: "Jasper Primary School",
      summary: "A shared vision. A school rooted in Nyairongo.",
      description:
        "Co-founded with Milton Edodi, Erisha Byaruhanga and Erick Mulindi, Jasper officially launched on 10 April 2025 in rural Uganda. It brings early childhood and primary learning closer to families. USIU-Africa reported 521 learners by the end of its first year. The team continues to build an education model shaped by the community it serves.",
      url: sources.launch,
      image: "/images/jasper-school.webp",
      category: "Education",
      technologies: [
        "Co-founder & team lead",
        "Nyairongo, Uganda",
        "2025 onwards",
      ],
      featured: true,
      createdAt: "2025-04-10T00:00:00Z",
    },
    {
      id: "nyairongo-learning-centre",
      title: "Nyairongo Learning Centre",
      summary: "Making room for reading, confidence and curiosity.",
      description:
        "Eric’s community give-back project created a learning centre and a four-week programme for 109 pupils. English practice and reasoning activities helped children become more confident learners. The initiative is documented in USIU-Africa’s Community Give-Back Project Impact Stories.",
      url: sources.giveback,
      category: "Community",
      technologies: ["Community give-back", "109 pupils", "Literacy"],
      featured: true,
      createdAt: "2022-01-01T00:00:00Z",
    },
    {
      id: "africa-shine",
      title: "Africa Shine Education Initiative",
      summary: "An early ambition to expand opportunity through education.",
      description:
        "Listed on Eric’s public profile from September 2022, Africa Shine set out to establish a primary school in Western Uganda with leadership and entrepreneurship at its heart. It records an early chapter of his commitment to rural education.",
      url: sources.profile,
      category: "Education",
      technologies: ["September 2022", "Leadership", "Entrepreneurship"],
      featured: false,
      createdAt: "2022-09-01T00:00:00Z",
    },
    {
      id: "gender-equity",
      title: "Community Hubs for Education Equity",
      summary: "Helping communities rethink the barriers facing girls.",
      description:
        "Eric’s profile records a 2024 Little Bets Education Challenge award from African Leadership Academy for a community-hub idea addressing gender attitudes. The award supported education equity workshops connected to the development of Jasper Primary School.",
      url: sources.profile,
      category: "Community",
      technologies: [
        "2024 Little Bets Challenge",
        "Gender equity",
        "Community dialogue",
      ],
      featured: true,
      createdAt: "2024-08-01T00:00:00Z",
    },
    {
      id: "jasper-digital-library",
      title: "Jasper Digital Library",
      summary: "Supporting the teachers who make learning possible.",
      description:
        "A collaboration with African Leadership Academy’s ALforEducation Apprenticeship Programme helped strengthen teaching practice and establish a digital library at Jasper. The school’s 2026 university feature describes this investment in learning resources and teacher development.",
      url: sources.impact,
      category: "Education",
      technologies: [
        "Jasper initiative",
        "Teacher development",
        "Learning resources",
      ],
      featured: false,
      createdAt: "2025-12-01T00:00:00Z",
    },
    {
      id: "teaching-community-service",
      title: "Teaching & Community Outreach",
      summary: "Service that starts with showing up.",
      description:
        "Eric’s public volunteer record includes teaching English and science at St. Andrea Primary School in 2017–2018 and assisting teachers at CIYOTA in 2020. His work included debate activities and reaching pupils at home during the pandemic.",
      url: sources.profile,
      category: "Service",
      technologies: ["2017–2020", "Teaching", "Outreach"],
      featured: false,
      createdAt: "2017-03-01T00:00:00Z",
    },
  ],
};
