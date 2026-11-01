import Link from "next/link";
import type { SiteData } from "@/lib/types";
import PortfolioHeader from "./portfolio-header";
import ContactForm from "./contact-form";
import { defaultSiteData } from "@/lib/defaults";
import HeroLanding from "./hero-landing";
import JasperProject from "./jasper-project";
import "../app/portfolio-refresh.css";
import ScrollReveals from "./scroll-reveals";
import JourneyGallery from "./journey-gallery";
import EditorialPhoto from "./editorial-photo";
import WorkContent from "./work-content";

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
  const jasper =
    data.projects.find(
      (project) =>
        project.id === "jasper-primary-school" ||
        project.title === "Jasper Primary School",
    ) ||
    defaultSiteData.projects.find(
      (project) => project.id === "jasper-primary-school",
    )!;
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
        cvUrl={data.cvUrl || "/Eric%20Ayamba-CV.pdf"}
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
        <HeroLanding name={data.name} learners={data.yearsExperience} />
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
        {educationContent}
        <WorkContent />
        <JasperProject project={jasper} learners={data.yearsExperience} />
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
                <div className="social-links" id="contact-socials">
                  {socials.map(([label, url]) => (
                    <a href={url} key={label} target="_blank" rel="noreferrer">
                      {label} <Arrow />
                    </a>
                  ))}
                </div>
                <EditorialPhoto context="contact" className="contact-photo" />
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
