"use client";

import { useState } from "react";

export default function HeroIntroduction({ description, about, skills }: {
  description: string; about: string; skills: string[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const isLong = description.length > 180;
  const first = isLong
    ? "I’m Eric Ayamba. My work brings education, ideas and people together to create opportunities for communities."
    : description;
  const remainder = isLong ? description : "";
  const sections = [
    { title: "The story behind my work", content: <>{remainder && <p>{remainder}</p>}<p>{about}</p></> },
    { title: "What I bring to the table", content: <><p>A few ways I contribute to the people and communities I work with.</p><div className="skills-list">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></> },
  ];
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
          <div><div className="hero-accordion-copy">{section.content}</div></div>
        </div>
      </div>)}
    </div>
  </div>;
}
