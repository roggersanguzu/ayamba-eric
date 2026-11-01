import SitePhoto, { SiteMediaCaption } from "./site-photo";
import type { Project } from "@/lib/types";
import { sources } from "@/lib/defaults";
import { ArrowUpRight } from "./icons";
import OrganizationLogo from "./organization-logo";
export default function JasperProject({
  project,
  learners,
}: {
  project: Project;
  learners: string;
}) {
  return (
    <section
      className="projects-section section-shell jasper-project"
      id="projects"
      aria-labelledby="jasper-title"
    >
      <div className="section-label">
        <span>03 / COMMUNITY IN ACTION</span>
        <span>THE JASPER STORY</span>
      </div>
      <div className="section-heading">
        <h2 id="jasper-title">
          One school.
          <br />
          <em>Many possibilities.</em>
        </h2>
        <p>
          A community-led commitment to opening doors for children in Nyairongo,
          Western Uganda.
        </p>
      </div>
      <article className="jasper-feature glass-card" id="jasper">
        <div className="jasper-feature-photo">
          <SitePhoto
            mediaKey="photo.project-jasper.0"
            fill
            sizes="(max-width:760px) 100vw, 55vw"
          />
          <span>
            <SiteMediaCaption mediaKey="photo.project-jasper.0" />
          </span>
        </div>
        <div className="jasper-feature-copy">
          <OrganizationLogo name="Jasper Primary School" />
          <span className="overline">EDUCATION BUILT WITH COMMUNITY</span>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <p>{project.description}</p>
          <div className="jasper-metrics" id="jasper-impact">
            <span>
              <b>{learners || "521"}</b>Learners at Jasper
            </span>
            <span>
              <b>8</b>Classrooms at launch
            </span>
            <span>
              <b>2025</b>School opens
            </span>
          </div>
          <a
            className="button"
            href={project.url || sources.launch}
            target="_blank"
            rel="noreferrer"
          >
            The story behind Jasper <ArrowUpRight size={16} />
          </a>
          <a
            className="text-link"
            href={sources.impact}
            target="_blank"
            rel="noreferrer"
          >
            Learners and community impact <ArrowUpRight size={16} />
          </a>
        </div>
      </article>
    </section>
  );
}
