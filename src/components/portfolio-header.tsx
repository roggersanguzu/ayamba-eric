"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "../app/navigation-submenus.css";
import ThemeToggle from "./theme-toggle";
import InclusivityControls from "./inclusivity-controls";
import NavigationGroup from "./navigation-group";
import SocialsDropdown from "./socials-dropdown";
import { Mail, Phone, Menu, Close } from "./icons";
const navigation = [
  {
    label: "Home",
    id: "home-menu",
    items: [
      {
        label: "Introduction",
        id: "home",
        detail: "Eric's personal introduction",
      },
      {
        label: "Milestones",
        id: "home-credentials",
        detail: "Learning, scholarship and community impact",
      },
    ],
  },
  {
    label: "About",
    id: "about-menu",
    items: [
      {
        label: "My story",
        id: "about",
        detail: "The person behind the purpose",
      },
      {
        label: "Values & motivation",
        id: "values",
        detail: "What guides Eric's work",
      },
      {
        label: "Biography & vision",
        id: "about-biography",
        detail: "Development, policy and purpose",
      },
      {
        label: "Education",
        id: "education",
        detail: "Qualifications and academic journey",
      },
    ],
  },
  {
    label: "Experience",
    id: "experience-menu",
    items: [
      {
        label: "Work experience",
        id: "work",
        detail: "Roles, organizations and achievements",
      },
      {
        label: "Leadership",
        id: "leadership",
        detail: "Representation and community service",
      },
      { label: "Skills", id: "skills", detail: "Knowledge put into practice" },
      {
        label: "Certifications",
        id: "certifications",
        detail: "Professional learning",
      },
      { label: "Awards", id: "awards", detail: "Recognition and achievement" },
      {
        label: "Conferences",
        id: "conferences",
        detail: "Ideas across borders",
      },
      {
        label: "Languages",
        id: "languages",
        detail: "Communication across cultures",
      },
      {
        label: "Interests",
        id: "interests",
        detail: "Beyond the professional journey",
      },
      {
        label: "Download CV",
        id: "cv",
        detail: "The full experience / PDF",
        download: true,
      },
    ],
  },
  {
    label: "Projects",
    id: "projects-menu",
    items: [
      {
        label: "Jasper overview",
        id: "projects",
        detail: "One school, many possibilities",
      },
      {
        label: "The school story",
        id: "jasper",
        detail: "A community-led beginning",
      },
      {
        label: "Learner impact",
        id: "jasper-impact",
        detail: "Education in Nyairongo",
      },
    ],
  },
  {
    label: "Insights",
    id: "insights-menu",
    items: [
      {
        label: "Features & stories",
        id: "journal",
        detail: "Perspectives and published features",
      },
      {
        label: "Photo journal",
        id: "gallery",
        detail: "People and moments along the way",
      },
    ],
  },
  {
    label: "Contact",
    id: "contact-menu",
    items: [
      { label: "Get in touch", id: "contact", detail: "Start a conversation" },
      {
        label: "Send a message",
        id: "contact-form",
        detail: "Enquiries and collaboration",
      },
      {
        label: "Social profiles",
        id: "contact-socials",
        detail: "Follow Eric's journey",
      },
    ],
  },
];

type Socials = {
  linkedin: string;
  instagram?: string;
  facebook?: string;
  x: string;
  email: string;
  phone: string;
};
export default function PortfolioHeader({
  socials,
  cvUrl,
}: {
  socials: Socials;
  cvUrl: string;
}) {
  const [menu, setMenu] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState("home");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const media = matchMedia("(max-width:980px)");
    const resize = () => {
      setMobile(media.matches);
      if (!media.matches) setMenu(false);
    };
    resize();
    media.addEventListener("change", resize);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActive(id);
          }
      },
      { rootMargin: "-12% 0px -55% 0px" },
    );
    document
      .querySelectorAll(
        "main section[id], #leadership, #skills, #certifications, #awards, #conferences, #languages, #interests, #values, #about-biography, #jasper-impact",
      )
      .forEach((node) => observer.observe(node));
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setMenu(false);
        setOpenGroup(null);
        if (media.matches) toggle.current?.focus();
      }
    };
    const dismiss = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setMenu(false);
        setOpenGroup(null);
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", resize);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);
  return (
    <header ref={header} className="site-header refresh-header">
      <div className="nav-shell">
        <Link
          href="/#home"
          className="wordmark nav-identity"
          aria-label="Eric Ayamba home"
        >
          <span className="nav-monogram" aria-hidden="true">
            EA
          </span>
          <span className="nav-name">
            eric ayamba<span>.</span>
          </span>
        </Link>
        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={`main-nav ${menu ? "is-open" : ""}`}
          inert={mobile && !menu}
        >
          {navigation.map((group) => (
            <NavigationGroup
              key={group.id}
              {...group}
              active={active}
              cvUrl={cvUrl}
              open={openGroup === group.id}
              onOpenChange={(value) => setOpenGroup(value ? group.id : null)}
              onNavigate={() => {
                setMenu(false);
                setOpenGroup(null);
              }}
            />
          ))}
          <SocialsDropdown socials={socials} />
          <div className="mobile-nav-contact">
            <a href={`mailto:${socials.email}`}>
              <Mail size={14} />
              {socials.email}
            </a>
            <a href={`tel:${socials.phone}`}>
              <Phone size={14} />
              {socials.phone}
            </a>
          </div>
        </nav>
        <div className="nav-utilities">
          <a
            className="header-cv"
            href={cvUrl}
            download="Eric Ayamba-CV.pdf"
            aria-label="Download CV"
          >
            <span className="cv-full">Download CV</span>
            <span className="cv-short" aria-hidden="true">
              CV
            </span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" />
            </svg>
          </a>
          <InclusivityControls />
          <ThemeToggle />
          <button
            ref={toggle}
            className={`menu-toggle hamburger ${menu ? "is-open" : ""}`}
            type="button"
            aria-label={menu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menu}
            aria-controls="primary-nav"
            onClick={() => {
              setMenu((value) => !value);
              setOpenGroup(null);
            }}
          >
            {menu ? <Close size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
