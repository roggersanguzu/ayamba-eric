"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";
import InclusivityControls from "./inclusivity-controls";
import SocialsDropdown from "./socials-dropdown";
import { Mail, Phone, Menu, Close } from "./icons";
const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Experience", "work"],
  ["Projects", "projects"],
  ["Insights", "journal"],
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
            setActive(
              id === "education" ? "about" : id === "gallery" ? "journal" : id,
            );
          }
      },
      { rootMargin: "-12% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((node) => observer.observe(node));
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setMenu(false);
        if (media.matches) toggle.current?.focus();
      }
    };
    const dismiss = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setMenu(false);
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
            href="/Eric%20Ayamba-CV.pdf"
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
            onClick={() => setMenu((value) => !value)}
          >
            {menu ? <Close size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
