"use client";

import { useState } from "react";
import type { HeroSection } from "@/lib/types";

export default function HeroIntroduction({ description, sections }: {
  description: string; sections: HeroSection[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const isLong = description.length > 180;
  const first = isLong
    ? "I’m Eric Ayamba. My work brings education, ideas and people together to create opportunities for communities."
    : description;
  return <div className="hero-introduction">
    <p className="hero-intro">{first}</p>
    <div className="hero-accordion" aria-label="Get to know Eric">
      {sections.map((section, index) => <div className="hero-accordion-item" key={section.title}>
        <h2><button type="button" id={`hero-trigger-${index}`} aria-expanded={open === index}
          aria-controls={`hero-panel-${index}`} onClick={() => setOpen(open === index ? null : index)}>
          <span className="accordion-number">0{index + 1}</span>{section.title}<span className="accordion-symbol" aria-hidden="true">+</span>
        </button></h2>
        <div className="hero-accordion-panel" id={`hero-panel-${index}`} role="region"
          aria-labelledby={`hero-trigger-${index}`} inert={open !== index} aria-hidden={open !== index} data-open={open === index}>
          <div><div className="hero-accordion-copy">{section.body.split(/\n\s*\n/).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div></div>
        </div>
      </div>)}
    </div>
  </div>;
}
