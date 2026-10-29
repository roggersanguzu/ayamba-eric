"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Facebook, Instagram, Linkedin, XIcon } from "./icons";

type SocialLinks = {
  linkedin: string;
  instagram?: string;
  facebook?: string;
  x: string;
};

export default function SocialsDropdown({ socials }: { socials: SocialLinks }) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !container.current?.contains(event.target)
      )
        setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <div
      className="socials-dropdown"
      ref={container}
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          matchMedia("(min-width:981px) and (hover:hover)").matches
        )
          setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (
          event.pointerType === "mouse" &&
          !event.currentTarget.contains(document.activeElement)
        )
          setOpen(false);
      }}
      onFocus={(event) => {
        const target = event.target as Element;
        if (
          target === trigger.current &&
          target.matches(":focus-visible") &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
        if (event.key === "ArrowDown" && event.target === trigger.current) {
          event.preventDefault();
          setOpen(true);
          requestAnimationFrame(() =>
            container.current?.querySelector<HTMLAnchorElement>("a")?.focus(),
          );
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="socials-trigger"
        aria-expanded={open}
        aria-controls="nav-social-links"
        onClick={(event) => {
          if (
            event.detail > 0 &&
            matchMedia("(min-width:981px) and (hover:hover)").matches
          )
            setOpen(true);
          else setOpen(!open);
        }}
      >
        Socials <ChevronDown size={14} />
      </button>
      <div
        id="nav-social-links"
        className="socials-panel"
        role="group"
        aria-label="Eric's social profiles"
        hidden={!open}
      >
        {(
          [
            ["LinkedIn", socials.linkedin, Linkedin],
            ["Instagram", socials.instagram, Instagram],
            ["Facebook", socials.facebook, Facebook],
            ["X / Twitter", socials.x, XIcon],
          ] as const
        )
          .filter(([, url]) => url)
          .map(([label, url, Icon]) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <Icon size={17} />
              <span>{label}</span>
            </a>
          ))}
      </div>
    </div>
  );
}
