"use client";
import { useRef } from "react";
import { ChevronDown, ArrowUpRight } from "./icons";
export type NavigationItem = {
  label: string;
  id: string;
  detail: string;
  download?: boolean;
};
export default function NavigationGroup({
  label,
  id,
  items,
  active,
  onNavigate,
  open,
  onOpenChange,
  cvUrl,
}: {
  label: string;
  id: string;
  items: NavigationItem[];
  active: string;
  onNavigate: () => void;
  open: boolean;
  onOpenChange: (value: boolean) => void;
  cvUrl: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current =
    active === items[0].id || items.some((item) => item.id === active);
  return (
    <div
      className="navigation-group"
      ref={container}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          onOpenChange(false);
      }}
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          matchMedia("(min-width:981px) and (hover:hover)").matches
        )
          onOpenChange(true);
      }}
      onPointerLeave={(event) => {
        if (
          event.pointerType === "mouse" &&
          !event.currentTarget.contains(document.activeElement)
        )
          onOpenChange(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          onOpenChange(false);
          trigger.current?.focus();
        }
        if (
          (event.key === "ArrowDown" || event.key === "ArrowUp") &&
          event.target === trigger.current
        ) {
          event.preventDefault();
          onOpenChange(true);
          requestAnimationFrame(() => {
            const links =
              container.current?.querySelectorAll<HTMLAnchorElement>(
                ".navigation-panel a",
              );
            if (links?.length)
              links[event.key === "ArrowUp" ? links.length - 1 : 0].focus();
          });
        } else if (
          open &&
          ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key) &&
          event.target instanceof HTMLAnchorElement &&
          event.target.closest(".navigation-panel")
        ) {
          event.preventDefault();
          const links = Array.from(
            container.current!.querySelectorAll<HTMLAnchorElement>(
              ".navigation-panel a",
            ),
          );
          const index = links.indexOf(event.target);
          links[
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? links.length - 1
                : (index +
                    (event.key === "ArrowDown" ? 1 : -1) +
                    links.length) %
                  links.length
          ]?.focus();
        }
      }}
    >
      <div className="navigation-primary">
        <a
          className="nav-primary-link"
          href={`#${items[0].id}`}
          aria-current={current ? "location" : undefined}
          onClick={() => {
            onOpenChange(false);
            onNavigate();
          }}
        >
          {label}
        </a>
        <button
          type="button"
          ref={trigger}
          className="navigation-trigger"
          aria-label={`Open ${label} submenu`}
          aria-expanded={open}
          aria-controls={id}
          onClick={(event) => {
            if (
              event.detail > 0 &&
              matchMedia("(min-width:981px) and (hover:hover)").matches
            )
              onOpenChange(true);
            else onOpenChange(!open);
          }}
        >
          <ChevronDown size={13} />
        </button>
      </div>
      <div
        className="navigation-panel"
        id={id}
        hidden={!open}
        role="group"
        aria-label={`${label} sections`}
      >
        <span className="navigation-caption">
          {label.toUpperCase()} / EXPLORE
        </span>
        {items.map((item) => (
          <a
            key={item.id}
            aria-label={item.label}
            href={item.download ? cvUrl : `#${item.id}`}
            download={item.download ? "Eric Ayamba-CV.pdf" : undefined}
            aria-current={active === item.id ? "location" : undefined}
            onClick={() => {
              onOpenChange(false);
              onNavigate();
            }}
          >
            <span>
              <b>{item.label}</b>
              <small>{item.detail}</small>
            </span>
            <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </div>
  );
}
