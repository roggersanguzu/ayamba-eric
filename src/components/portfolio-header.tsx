"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./theme-toggle";
import InclusivityControls from "./inclusivity-controls";
import SocialsDropdown from "./socials-dropdown";
import { Mail, Phone, Menu, Close, ArrowUpRight } from "./icons";
const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Work", "work"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Journal", "journal"],
  ["Contact", "contact"],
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
      .querySelectorAll("main section[id]")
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
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="nav-cv"
            href="/Eric%20Ayamba-CV.pdf"
            download="Eric Ayamba-CV.pdf"
          >
            Download CV
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" />
            </svg>
          </a>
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
        <a className="nav-cta" href="#contact">
          Let's connect <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
