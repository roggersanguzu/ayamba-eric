import Image from "next/image";
import OrganizationLogo from "./organization-logo";
import { photoLibrary } from "@/lib/photo-library";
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
          <EditorialPhoto context="about" />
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
          <span className="overline">MY STORY</span>
          <h3>From Nyairongo, with purpose.</h3>
          <p>
            My journey began in Nyairongo in Western Uganda. As a
            first-generation university student, my experience of education
            continues to shape the opportunities I want to help create for
            others.
          </p>
          <p>{data.about}</p>
          <div className="about-values">
            <h3>What guides my work</h3>
            <p>
              Inclusive development. Equal opportunity. Community empowerment.
              Sustainability. Leadership through service.
            </p>
          </div>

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
      <div className="about-biography">
        {data.heroSections.map((section) => (
          <article key={section.title}>
            <h3>{section.title}</h3>
            {section.body.split(/\n\s*\n/).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>
        ))}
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
            <EditorialPhoto context="education" className="education-photo" />
            <div className="education-seal">
              <span>KEEP</span>
              <b>growing.</b>
              <span>KEEP GIVING BACK</span>
            </div>
          </div>
          <div className="education-timeline">
            {data.education.map((item) => (
              <article key={item.qualification}>
                <OrganizationLogo name={item.institution} />
                <span className="education-period">{item.period}</span>
                <h3>{item.qualification}</h3>
                <b>{item.institution}</b>
                <p>{item.detail}</p>
                {/united states|usiu/i.test(item.institution) && (
                  <div className="education-distinction">
                    <b>3.924 / 4.00 CGPA</b>
                    <span>Summa Cum Laude</span>
                    <span>Top Graduating Student, Finance (2025)</span>
                  </div>
                )}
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
          <div className="journal-photo" data-photo-context="journal-impact">
            <Image
              src={photoLibrary["journal-impact"][0].src}
              alt={photoLibrary["journal-impact"][0].alt}
              fill
              sizes="(max-width: 760px) 90vw, 45vw"
            />
          </div>
          <span className="overline">USIU-AFRICA · 29 JANUARY 2026</span>
          <h3>How Eric Ayamba is transforming education in rural Uganda</h3>
          <span className="text-link">
            Read the feature <Arrow />
          </span>
        </a>
        <a href={sources.launch} target="_blank" rel="noreferrer">
          <div className="journal-photo" data-photo-context="journal-launch">
            <Image
              src={photoLibrary["journal-launch"][0].src}
              alt={photoLibrary["journal-launch"][0].alt}
              fill
              sizes="(max-width: 760px) 90vw, 45vw"
            />
          </div>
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
