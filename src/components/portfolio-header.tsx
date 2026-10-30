"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./theme-toggle";
import InclusivityControls from "./inclusivity-controls";
import SocialsDropdown from "./socials-dropdown";
import NavigationGroup from "./navigation-group";
import { Mail, Phone, Menu, Close } from "./icons";
const portfolioItems = [
  { label: "Work Experience", id: "work", detail: "My professional journey" },
  { label: "Leadership", id: "leadership", detail: "Representation & service" },
  { label: "Certifications", id: "certifications", detail: "Professional learning" },
  { label: "Awards", id: "awards", detail: "Recognition along the way" },
  { label: "Conferences", id: "conferences", detail: "Ideas across borders" },
  { label: "Download CV", id: "cv", detail: "The full story / PDF", download: true },
];
const journeyItems = [
  { label: "About", id: "about", detail: "The person behind the purpose" },
  { label: "Education", id: "education", detail: "Learning & growth" },
  { label: "Journal", id: "journal", detail: "Stories & perspectives" },
  { label: "In the Field", id: "gallery", detail: "A community photo journal" },
];
type Socials = {
  linkedin: string;
  instagram?: string;
  facebook?: string;
  x: string;
  email: string;
  phone: string;
};
export default function PortfolioHeader({ socials }: { socials: Socials }) {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px" },
    );
    document
      .querySelectorAll("main section[id], #leadership, #certifications, #awards, #conferences")
      .forEach((node) => observer.observe(node));
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) setMenu(false);
    };
    document.addEventListener("keydown", escape);
    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link
          className="wordmark nav-identity"
          href="/#home"
          aria-label="Eric Ayamba home"
        >
          <Image src="/images/eric-head.webp" alt="" width={30} height={30} />
          <span className="nav-name">
            eric ayamba<span>.</span>
          </span>
        </Link>
        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={menu ? "main-nav is-open" : "main-nav"}
        >
          <a href="#home" aria-current={active === "home" ? "location" : undefined} onClick={() => setMenu(false)}>Home</a>
          <NavigationGroup label="My Journey" id="journey-navigation" items={journeyItems} active={active} onNavigate={() => setMenu(false)} />
          <NavigationGroup label="Work Portfolio" id="portfolio-navigation" items={portfolioItems} active={active} onNavigate={() => setMenu(false)} />
          <a href="#projects" aria-current={active === "projects" ? "location" : undefined} onClick={() => setMenu(false)}>Projects</a>
          <a href="#contact" aria-current={active === "contact" ? "location" : undefined} onClick={() => setMenu(false)}>Contact</a>
          <SocialsDropdown socials={socials} />
          <div className="mobile-nav-contact">
            <a href={`mailto:${socials.email}`}>
              <Mail size={15} />
              {socials.email}
            </a>
            <a href={`tel:${socials.phone}`}>
              <Phone size={15} />
              {socials.phone}
            </a>
          </div>
        </nav>
        <div className="nav-utilities">
          <InclusivityControls />
          <ThemeToggle />
          <button
            className={`menu-toggle hamburger ${menu ? "is-open" : ""}`}
            type="button"
            aria-label={menu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menu}
            aria-controls="primary-nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <Close size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
