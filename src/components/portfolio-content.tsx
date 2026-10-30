import Image from "next/image";
import EditorialPhoto from "./editorial-photo";
import type { SiteData } from "@/lib/types";
import { sources } from "@/lib/defaults";
const Arrow = () => <span aria-hidden="true">↗</span>;
export function AboutContent({ data }: { data: SiteData }) {
  return (
    <section className="about-section section-shell" id="about">
      <div className="section-label">
        <span>01 / THE PERSON BEHIND THE PURPOSE</span>
        <span>ABOUT ERIC</span>
      </div>
      <div className="about-layout">
        <div>
          <h2>
            Big change.
            <br />
            <em>Human beginnings.</em>
          </h2>
          <EditorialPhoto src="/images/journey/baobab-community.webp" alt="Eric with fellow Baobab community members outdoors" caption="People at the heart of the journey." />
          <p className="large-copy">
            The most meaningful work begins with listening to a community and
            believing in what it can become.
          </p>
          <a
            className="text-link"
            href={data.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            Meet me on LinkedIn <Arrow />
          </a>
        </div>
        <div className="about-story">
          <p>{data.about}</p>
          <p>
            I believe progress is something we build together: with families,
            with educators, and with people willing to invest in the next
            generation.
          </p>
          <div className="skills-list">
            {data.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          {data.cvUrl && (
            <a
              className="text-link"
              href={data.cvUrl}
              target="_blank"
              rel="noreferrer"
            >
              View my CV <Arrow />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
export function EducationContent({ data }: { data: SiteData }) {
  return (
    <section className="education-section" id="education">
      <div className="section-shell">
        <div className="section-label">
          <span>04 / ALWAYS A LEARNER</span>
          <span>EDUCATION & GROWTH</span>
        </div>
        <div className="education-layout">
          <div>
            <h2>
              Learning today.
              <br />
              <em>Leading with purpose.</em>
            </h2>
            <p>
              Financial knowledge, economic curiosity and a commitment to
              bringing learning back to the community.
            </p>
            <EditorialPhoto src="/images/journey/eric-exhibition.webp" alt="Eric in a red jacket visiting an exhibition" caption="A curious mind. A lifelong learner." className="education-photo" />
            <div className="education-seal">
              <span>KEEP</span>
              <b>growing.</b>
              <span>KEEP GIVING BACK</span>
            </div>
          </div>
          <div className="education-timeline">
            {data.education.map((item) => (
              <article key={item.qualification}>
                <span className="education-period">{item.period}</span>
                <h3>{item.qualification}</h3>
                <b>{item.institution}</b>
                <p>{item.detail}</p>
              </article>
            ))}
            <a
              className="text-link"
              href={data.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Education & credentials on LinkedIn <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function JournalContent({ data }: { data: SiteData }) {
  return (
    <section className="journal-section section-shell" id="journal">
      <div className="section-label">
        <span>05 / STORIES FROM THE JOURNEY</span>
        <span>IN THE SPOTLIGHT</span>
      </div>
      <div className="section-heading">
        <h2>
          Good work.
          <br />
          <em>Worth sharing.</em>
        </h2>
        <p>
          Perspectives on education, community and turning a shared vision into
          action.
        </p>
      </div>
      <div className="journal-grid">
        <a href={sources.impact} target="_blank" rel="noreferrer">
          <div className="journal-photo"><Image src="/images/journey/community-gathering.webp" alt="Eric with fellow participants in a garden courtyard" fill sizes="(max-width: 760px) 90vw, 45vw" /></div>
          <span className="overline">USIU-AFRICA · 29 JANUARY 2026</span>
          <h3>How Eric Ayamba is transforming education in rural Uganda</h3>
          <span className="text-link">
            Read the feature <Arrow />
          </span>
        </a>
        <a href={sources.launch} target="_blank" rel="noreferrer">
          <div className="journal-photo"><Image src="/images/jasper-school.webp" alt="Eric with fellow founders at the Jasper Primary School launch" fill sizes="(max-width: 760px) 90vw, 45vw" /></div>
          <span className="overline">USIU-AFRICA · 16 APRIL 2025</span>
          <h3>A school, a community, and the beginning of something bigger</h3>
          <span className="text-link">
            The Jasper launch story <Arrow />
          </span>
        </a>
      </div>
    </section>
  );
}
