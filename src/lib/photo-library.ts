export type OwnedPhoto = {
  src: string;
  alt: string;
  caption: string;
  sourceId: string;
  position?: string;
};

// One source belongs to exactly one editorial context, including every carousel slide.
export const photoLibrary: Record<string, OwnedPhoto[]> = {
  hero: [
    {
      src: "/images/journey/eric-img_0683-1DKZ2n.webp",
      alt: "Eric Ayamba in graduation robes holding his Top Student in Finance award",
      caption: "USIU-Africa graduation and recognition.",
      sourceId: "1DKZ2nTbnGE-k1nYLdXzpCInzztz1bKHj",
    },
    {
      src: "/images/journey/professional-milestone.webp",
      alt: "Eric receiving recognition at a USIU-Africa event",
      caption: "Learning, leadership and service.",
      sourceId: "1Tp50RVK4cBD259Eis3CYSjdYRui-jDqa",
    },
    {
      src: "/images/journey/award-celebration.webp",
      alt: "Eric receiving an award alongside a fellow recipient",
      caption: "Progress is something we share.",
      sourceId: "1dMvFZt2OULPAhIqJrqh6y6iv4AsmX1rZ",
    },
  ],
  "project-jasper": [
    {
      src: "/images/jasper-school.webp",
      alt: "Eric with fellow founders at the launch of Jasper Primary School",
      caption: "The Jasper Primary School launch.",
      sourceId: "jasper-launch",
    },
  ],
  "project-learning": [
    {
      src: "/images/journey/community-gathering.webp",
      alt: "Eric with fellow participants in a garden courtyard",
      caption: "Community, connection and shared purpose.",
      sourceId: "1T_r2RadSOIkIyA2kYk__tX48pPxKQNQ3",
    },
  ],
  "project-equity": [
    {
      src: "/images/journey/eric-img_0125-1wg-3Y.webp",
      alt: "Eric with colleagues outside a stone-fronted building",
      caption: "People working together for a more inclusive future.",
      sourceId: "1wg-3YAjEHTQOiuoVtcTrWza8_gX8OeLR",
    },
  ],
  "project-africa-shine": [
    {
      src: "/images/journey/eric-img_0146-1ZgM-r.webp",
      alt: "Eric with fellow participants outside a learning institution",
      caption: "Ideas grow through shared learning.",
      sourceId: "1ZgM-rWNX9gcxE90F8WWh3DkVj7Qhzgil",
    },
  ],
  "project-digital": [
    {
      src: "/images/journey/event-portrait.webp",
      alt: "Eric exploring an exhibition in a red jacket",
      caption: "A continuing curiosity about learning and ideas.",
      sourceId: "1K-ZwHZL18Xc82_uisJIQeaqBJSmHrydV",
    },
  ],
  "project-teaching": [
    {
      src: "/images/journey/baobab-community.webp",
      alt: "Eric with fellow Baobab community members outdoors",
      caption: "Community learning and connection.",
      sourceId: "1CXyVTn8ciWrcp1ItzEAZTUnEZy7Xde9B",
    },
  ],
  "project-boarding": [
    {
      src: "/images/journey/eric-img_0149-1O2WmO.webp",
      alt: "Eric with fellow participants outside a learning institution",
      caption: "Partnerships that open doors.",
      sourceId: "1O2WmOkCbSV4qFh2oBvO-YlKVQ0sIH_ku",
    },
  ],
  "project-council": [
    {
      src: "/images/journey/eric-img_0153-1XO2OO.webp",
      alt: "Eric with a group of scholars outside a stone-fronted building",
      caption: "Leadership grounded in people.",
      sourceId: "1XO2OOj2KidtNKe9xrITvElroi8VttlOR",
    },
  ],
  "project-baobab": [
    {
      src: "/images/journey/baobab-team.webp",
      alt: "Eric with members of the Baobab community in green shirts",
      caption: "The Baobab learning community.",
      sourceId: "1f7dY2orRdiqMztO8WN6xDN5Lag9UC80y",
    },
  ],
  education: [
    {
      src: "/images/journey/eric-img_0684-17tn27.webp",
      alt: "Eric in graduation robes holding his diploma",
      caption: "A milestone in a lifelong learning journey.",
      sourceId: "17tn27BzfcZ9Wxyps1daWu3-38R3muy8N",
    },
    {
      src: "/images/journey/eric-img_0289-1nVY0I.webp",
      alt: "Eric celebrating graduation with fellow participants",
      caption: "Learning is strengthened by the people alongside us.",
      sourceId: "1nVY0I3fhWmNUYh6v-BL_wCwBxWHbtZob",
    },
    {
      src: "/images/journey/eric-img_0325-1uzNCu.webp",
      alt: "Eric celebrating graduation with supporters",
      caption: "A shared moment of pride and possibility.",
      sourceId: "1uzNCu7AyvaRzuU5veJVmBRolG9R25xAe",
    },
  ],
  awards: [
    {
      src: "/images/journey/award-presentation.webp",
      alt: "Eric receiving an award at a USIU-Africa event",
      caption: "Recognition for commitment and service.",
      sourceId: "187bLFuchko31bfkqcf6ecA0jKxfrP8jc",
    },
  ],
  conferences: [
    {
      src: "/images/journey/eric-fullsizerender-1pi_AW.webp",
      alt: "Eric with a fellow participant beside an AL for Education banner",
      caption: "Conversations about the future of education.",
      sourceId: "1pi_AWCAhqcY85PyaNr9Q90bDY08ZkddN",
    },
    {
      src: "/images/journey/conference-conversation.webp",
      alt: "Eric with a fellow conference participant wearing lanyards",
      caption: "Connecting with peers across borders.",
      sourceId: "1hM4PBoS0fdGSQwCfSKvCgzb4ohsecbgb",
    },
    {
      src: "/images/journey/eric-img_0401-1rcsIV.webp",
      alt: "Eric with a fellow participant outside a conference venue",
      caption: "Relationships that continue beyond the gathering.",
      sourceId: "1rcsIVniPVN4-Sgt1ivGkIHmpMYlM7h3E",
    },
  ],
  about: [
    {
      src: "/images/journey/eric-img_0163-1jy9QZ.webp",
      alt: "Eric with fellow participants outside a learning institution",
      caption: "The people behind a journey of purpose.",
      sourceId: "1jy9QZthBOW0E_-RZaP9kKGuFaNMP3r4u",
    },
  ],
  skills: [
    {
      src: "/images/journey/eric-img_0111-1EjpBp.webp",
      alt: "Eric and a colleague presenting in a meeting room",
      caption: "Knowledge put into practice.",
      sourceId: "1EjpBp5eXz-TmJXTr1O_wacKK5DSI4-aT",
    },
  ],
  certifications: [
    {
      src: "/images/journey/eric-img_0132-1LK5xP.webp",
      alt: "Eric receiving a certificate folder outside a learning institution",
      caption: "A commitment to continued professional learning.",
      sourceId: "1LK5xPIpEL0Y2vW31wDVaIp9FQ7o2nWCU",
    },
  ],
  languages: [
    {
      src: "/images/journey/eric-img_0777-1zZJRJ.webp",
      alt: "Eric with a fellow traveller at an airport",
      caption: "Connecting across cultures and places.",
      sourceId: "1zZJRJl5YVFlW7Tb8CCeB672Su4R8tPgS",
    },
  ],
  work: [
    {
      src: "/images/eric-profile.webp",
      alt: "Eric Ayamba in a navy blazer, smiling with his arms folded",
      caption: "Eric Ayamba. Knowledge in service of community.",
      sourceId: "eric-professional-portrait",
    },
  ],
  "journal-impact": [
    {
      src: "/images/journey/eric-img_0402-1dqsan.webp",
      alt: "Eric with a fellow participant at an event",
      caption: "A moment from Eric\u2019s wider journey.",
      sourceId: "1dqsan1NnO7-WI9ClLGEsM1WDIRg97QA5",
    },
  ],
  "journal-launch": [
    {
      src: "/images/journey/eric-exhibition.webp",
      alt: "Eric visiting an exhibition in a red jacket",
      caption: "Curiosity, education and new perspectives.",
      sourceId: "1YTYR3MmHKjcyI7kx5IV03iKGMlG7UnYy",
    },
  ],
  contact: [
    {
      src: "/images/journey/eric-img_0945-1eg6nq.webp",
      alt: "Eric with a fellow participant at an indoor event",
      caption: "The next chapter starts with a conversation.",
      sourceId: "1eg6nqMK-mnUBc3vRQAghz9I3GmAEDgOu",
    },
  ],
  gallery: [
    {
      src: "/images/journey/eric-img_0743-107oj5.webp",
      alt: "Eric with fellow participants at an outdoor gathering",
      caption: "People along the way.",
      sourceId: "107oj5g_2CC1D4idxtnlovhmM-yRhMRp8",
    },
    {
      src: "/images/journey/eric-img_0793-13E0Pl.webp",
      alt: "Eric among fellow participants at an indoor gathering",
      caption: "Shared moments. Lasting connections.",
      sourceId: "13E0PlTWURVbjtoEt_1Vv2E_m13xwQhgA",
    },
    {
      src: "/images/journey/eric-img_0938-1374RW.webp",
      alt: "Eric with a fellow participant at an event",
      caption: "Ideas begin with a conversation.",
      sourceId: "1374RWtuv9sQ-IB9BTpNLcdIg1a4_4Z31",
    },
    {
      src: "/images/journey/eric-img_0950-1etwKU.webp",
      alt: "Eric with fellow participants at an indoor event",
      caption: "Across communities and borders.",
      sourceId: "1etwKUmfkqu0ZSjQNoJMb4YlqvhSxV4xl",
    },
  ],
};

export const photoContextLabels: Record<string, string> = {
  education: "Education and growth",
  awards: "Awards and recognition",
  conferences: "Conferences and gatherings",
  about: "About Eric",
  skills: "Skills in practice",
  certifications: "Professional certifications",
  languages: "Languages and cultural connections",
  work: "Professional journey",
  contact: "Conversations and connections",
};
