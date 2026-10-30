import Image from "next/image";
import Link from "next/link";
import type { SiteData } from "@/lib/types";
import PortfolioHeader from "./portfolio-header";
import ContactForm from "./contact-form";
import ProjectControls from "./project-controls";
import ScrollReveals from "./scroll-reveals";
import JourneyGallery from "./journey-gallery";
import HeroIntroduction from "./hero-introduction";
import HeroStories from "./hero-stories";
import WorkContent from "./work-content";
import { sources } from "@/lib/defaults";

const Arrow = () => <span aria-hidden="true">↗</span>;
export default function Portfolio({
  data,
  aboutContent,
  educationContent,
  journalContent,
}: {
  data: SiteData;
  aboutContent: React.ReactNode;
  educationContent: React.ReactNode;
  journalContent: React.ReactNode;
}) {
  const projects = data.projects.map(project => ({ ...project, image: project.image || (project.id === "baobab-ambassador" ? "/images/journey/baobab-team.webp" : undefined) })).sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );
  const socials = [
    ["LinkedIn", data.linkedin],
    ["Instagram", data.instagram],
    ["Facebook", data.facebook],
    ["X / Twitter", data.x],
    [
      "WhatsApp",
      data.whatsapp
        ? `https://wa.me/${data.whatsapp.replace(/\D/g, "")}`
        : undefined,
    ],
  ].filter(([, url]) => url);
  return (
    <>
      <ScrollReveals />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PortfolioHeader
        socials={{
          linkedin: data.linkedin,
          instagram: data.instagram,
          facebook: data.facebook,
          x: data.x,
          email: data.email,
          phone: data.kenyaPhone || data.ugandaPhone,
        }}
      />
      <main id="main">
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="overline">
              <span className="live-dot" /> EDUCATION · LEADERSHIP · COMMUNITY
            </p>
            <h1>
              {data.heroTitle}
              <br />
              <em>{data.heroAccent}</em>
            </h1>
            <HeroIntroduction description={data.heroDescription} about={data.about} skills={data.skills} />
            <div className="hero-actions">
              <a className="button" href="#work">
                Explore my work <Arrow />
              </a>
              <a className="text-link" href="#about">
                A little about me <span>↓</span>
              </a>
            </div>
            <HeroStories
              stories={projects
                .filter((p) => p.featured)
                .slice(0, 3)
                .map(({ id, title, summary, url }) => ({
                  id,
                  title,
                  summary,
                  url,
                }))}
            />
          </div>
          <figure className="hero-portrait portrait-orbit">
            <div className="portrait-halo" aria-hidden="true" />
            <div className="portrait-disc">
              <Image
                src={data.profileImage || "/images/eric-profile.webp"}
                alt="Eric Ayamba"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 760px) 82vw, 440px"
                className="portrait-image"
              />
            </div>
            <figcaption>
              <span className="live-dot" />
              <span>
                Eric Ayamba
                <br />
                <b>People. Purpose. Possibility.</b>
              </span>
            </figcaption>
            <a
              className="portrait-social"
              href={data.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Follow the journey: Eric on Instagram"
            >
              Follow the journey <Arrow />
            </a>
          </figure>
        </section>
        <div className="belief-strip">
          <div className="section-shell">
            <span>A BELIEF THAT GUIDES MY WORK</span>
            <p>
              Every child deserves the opportunity <em>to become.</em>
            </p>
            <span aria-hidden="true">✳</span>
          </div>
        </div>
        {aboutContent}
        <section
          className="impact-section"
          aria-label="Documented community impact"
        >
          <div className="section-shell impact-grid">
            <div>
              <span className="overline">SMALL BEGINNINGS. REAL PEOPLE.</span>
              <h2>
                Purpose,
                <br />
                <em>put into practice.</em>
              </h2>
            </div>
            <a href={sources.impact} target="_blank" rel="noreferrer">
              <strong>
                {data.yearsExperience}
                <span>↗</span>
              </strong>
              <b>Learners at Jasper</b>
              <small>End of 2025 · USIU-Africa report</small>
            </a>
            <a href={sources.giveback} target="_blank" rel="noreferrer">
              <strong>
                {data.projectsDelivered}
                <span>↗</span>
              </strong>
              <b>Pupils in the give-back programme</b>
              <small>Community learning centre · USIU-Africa</small>
            </a>
            <a href={sources.launch} target="_blank" rel="noreferrer">
              <strong>
                {data.sectorsServed}
                <span>↗</span>
              </strong>
              <b>A new chapter for Nyairongo</b>
              <small>Jasper Primary School officially opens</small>
            </a>
          </div>
        </section>
        <WorkContent />
        <section className="projects-section section-shell" id="projects">
          <div className="section-label">
            <span>03 / WORK THAT MATTERS</span>
            <span>COMMUNITY IN ACTION</span>
          </div>
          <div className="section-heading">
            <h2>
              Ideas are a beginning.
              <br />
              <em>Impact is the work.</em>
            </h2>
            <p>
              Education initiatives, community service and the people at the
              heart of it all.
            </p>
          </div>
          <ProjectControls
            categories={[...new Set(data.projects.map((p) => p.category))]}
            total={projects.length}
          />
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`initiative ${project.image ? "has-photo" : ""}`}
                key={project.id}
                data-category={project.category}
                data-search={`${project.title} ${project.summary} ${project.description}`.toLowerCase()}
              >
                {project.image ? (
                  <div className="initiative-photo">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 760px) 100vw, 55vw"
                    />
                  </div>
                ) : (
                  <div className="initiative-card-header">
                    <span
                      className={
                        "category-badge category-" +
                        project.category.toLowerCase()
                      }
                    >
                      {project.category}
                    </span>
                    <span className="initiative-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
                <div className="initiative-content">
                  <div className="initiative-meta">
                    <span>
                      {project.featured
                        ? "Featured initiative"
                        : "Community story"}
                    </span>
                    <span>
                      {project.technologies[2] || project.technologies[0]}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <details>
                    <summary>
                      Explore this initiative <span>+</span>
                    </summary>
                    <div className="initiative-details">
                      <p>{project.description}</p>
                      <div className="project-tags">
                        {project.technologies.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      {project.url && (
                        <a
                          href={project.url}
                          className="text-link"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Read the source story <Arrow />
                        </a>
                      )}
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
          <div className="empty-results" id="project-empty" hidden>
            <h3>No matching initiatives</h3>
            <p>Try another search or category.</p>
          </div>
          <p className="source-note">
            A selection of publicly documented work. Individual stories link to
            their sources; Jasper programmes form part of the school’s wider
            work.
          </p>
        </section>
        {educationContent}
        {journalContent}
        <JourneyGallery />
        <section className="contact-section" id="contact">
          <div className="section-shell">
            <div className="section-label">
              <span>06 / THE NEXT CHAPTER</span>
              <span>LET’S CONNECT</span>
            </div>
            <div className="contact-layout">
              <div>
                <span className="overline">
                  <span className="live-dot" />
                  {data.availability}
                </span>
                <h2>
                  Good things begin
                  <br />
                  <em>with a conversation.</em>
                </h2>
                <p>
                  Have an idea for education, a community partnership, or a
                  conversation about shared impact? I’d love to hear from you.
                </p>
                {data.email && (
                  <a className="contact-email" href={`mailto:${data.email}`}>
                    {data.email} <Arrow />
                  </a>
                )}
                <div className="social-links">
                  {socials.map(([label, url]) => (
                    <a href={url} key={label} target="_blank" rel="noreferrer">
                      {label} <Arrow />
                    </a>
                  ))}
                </div>
                {(data.kenyaPhone || data.ugandaPhone) && (
                  <a href={`tel:${data.kenyaPhone || data.ugandaPhone}`}>
                    {data.kenyaPhone || data.ugandaPhone}
                  </a>
                )}
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <Link className="wordmark" href="/#home">
          eric ayamba<span>.</span>
        </Link>
        <p>People. Purpose. Possibility.</p>
        <div>
          <span>
            © {new Date().getFullYear()} Eric Ayamba. All rights reserved.
          </span>
          <Link
            className="footer-login"
            href="/admin/login"
            aria-label="Studio access: Administrator sign-in"
          >
            Studio access
          </Link>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
