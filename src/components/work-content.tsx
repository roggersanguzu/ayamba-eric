import EditorialPhoto from "./editorial-photo";
import {
  workExperience,
  leadershipExperience,
  professionalSkills,
  professionalHighlights,
  type WorkExperience,
} from "@/lib/work-experience";
import { ArrowUpRight, MapPin, Globe } from "./icons";
import "../app/work.css";

export default function WorkContent() {
  return (
    <section
      className="work-section section-shell"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="section-label">
        <span>02 / EXPERIENCE WITH PURPOSE</span>
        <span>WORK & LEADERSHIP</span>
      </div>
      <div className="section-heading">
        <h2 id="work-title">
          Experience that connects.
          <br />
          <em>Work that gives back.</em>
        </h2>
        <p>
          From community-led education to financial stewardship, a career built
          around people and possibility.
        </p>
      </div>
      <div className="work-layout">
        <aside className="work-intro">
          <span className="overline">
            <Globe size={17} /> ACROSS COMMUNITIES & BORDERS
          </span>
          <h3>
            Knowledge in service
            <br />
            of others.
          </h3>
          <p>
            Building schools. Supporting scholars. Strengthening organisations.
            Each role is part of the same commitment to meaningful change.
          </p>
          <EditorialPhoto context="work" />
          <div className="work-counts">
            <span>
              <b>{workExperience.length.toString().padStart(2, "0")}</b>Work
              roles
            </span>
            <span>
              <b>{leadershipExperience.length.toString().padStart(2, "0")}</b>
              Leadership positions
            </span>
          </div>
          <a
            className="text-link"
            href="/Eric%20Ayamba-CV.pdf"
            download="Eric Ayamba-CV.pdf"
          >
            Download the full CV <ArrowUpRight size={17} />
          </a>
          <small>Roles, dates and achievements as listed in Eric’s CV.</small>
        </aside>
        <div className="work-timeline">
          <h3 className="work-group-title">
            Work experience <span>01 / Professional journey</span>
          </h3>
          {workExperience.map((item, index) => (
            <ExperienceCard
              key={`${item.organization}-${item.role}`}
              item={item}
              open={index < 2}
            />
          ))}
          <h3 id="leadership" className="work-group-title work-leadership-title">
            Leadership experience <span>02 / Serving others</span>
          </h3>
          {leadershipExperience.map((item) => (
            <ExperienceCard key={item.role} item={item} />
          ))}
        </div>
      </div>
      <div className="work-toolkit">
        <div>
          <span className="overline">THE KNOWLEDGE BEHIND THE WORK</span>
          <h3>Skills with a purpose.</h3>
          <EditorialPhoto context="skills" className="skills-photo" />
        </div>
        <ul>
          {professionalSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      <div className="work-highlights">
        {professionalHighlights.map((group) => (
          <article id={({ "Professional certifications": "certifications", "Awards & recognition": "awards", "Conferences & gatherings": "conferences" } as Record<string, string>)[group.title]} key={group.title}>
            {group.title === "Professional certifications" && <EditorialPhoto context="certifications" />}
            {group.title === "Languages" && <EditorialPhoto context="languages" />}
            {group.title === "Awards & recognition" && <EditorialPhoto context="awards" />}
            {group.title === "Conferences & gatherings" && <EditorialPhoto context="conferences" />}
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExperienceCard({
  item,
  open = false,
}: {
  item: WorkExperience;
  open?: boolean;
}) {
  return (
    <article className="work-entry">
      <span className="work-period">{item.period}</span>
      <h4>{item.role}</h4>
      <p className="work-organization">{item.organization}</p>
      <span className="work-location">
        <MapPin size={13} />
        {item.location}
      </span>
      <details open={open}>
        <summary>
          Responsibilities & achievements <span aria-hidden="true">+</span>
        </summary>
        <ul>
          {item.achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>
      </details>
    </article>
  );
}
