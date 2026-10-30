"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "./icons";

type Item = { label: string; id: string; detail: string; download?: boolean };
export default function NavigationGroup({ label, id, items, active, onNavigate }: {
  label: string; id: string; items: Item[]; active: string; onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <div className="navigation-group" ref={container}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault(); event.stopPropagation(); setOpen(false); trigger.current?.focus();
        }
        if (event.key === "ArrowDown" && event.target === trigger.current) {
          event.preventDefault(); setOpen(true);
          requestAnimationFrame(() => container.current?.querySelector("a")?.focus());
        }
      }}>
      <button ref={trigger} type="button" className="navigation-trigger"
        aria-expanded={open} aria-controls={id} data-active={items.some(item => item.id === active)}
        onClick={() => setOpen(!open)}>
        {label} <ChevronDown size={14} />
      </button>
      <div className="navigation-panel" id={id} hidden={!open} role="group" aria-label={label}>
        <span className="navigation-caption">{label === "Work Portfolio" ? "EXPERIENCE WITH PURPOSE" : "THE PERSON & THE PERSPECTIVE"}</span>
        {items.map(item => <a key={item.id} aria-label={item.label}
          href={item.download ? "/Eric%20Ayamba-CV.pdf" : `#${item.id}`}
          download={item.download ? "Eric Ayamba-CV.pdf" : undefined}
          aria-current={active === item.id ? "location" : undefined}
          onClick={() => { setOpen(false); onNavigate(); }}>
          <span><b>{item.label}</b><small>{item.detail}</small></span><span aria-hidden="true">{item.download ? "↓" : "↗"}</span>
        </a>)}
      </div>
    </div>
  );
}
