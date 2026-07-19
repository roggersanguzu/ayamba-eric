"use client";

import Link from "next/link";
import { useState } from "react";
import type { Service, SiteData } from "@/lib/types";
import type { ServiceDetail } from "@/lib/service-details";
import { serviceSlug } from "@/lib/service-details";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  serviceIcons,
  WhatsApp,
} from "./icons";

function ContextPreview({ icon }: { icon: string }) {
  const [feedback, setFeedback] = useState("");
  const activate = (message: string) => setFeedback(message);
  const notice = feedback ? (
    <div className="cap-demo-feedback" role="status">
      <span />
      <b>{feedback}</b>
    </div>
  ) : null;
  if (icon === "card")
    return (
      <div className="cap-ui payment-ui">
        <div className="cap-windowbar">
          <span>Payment operations</span>
          <span className="cap-live">Live</span>
        </div>
        <div className="payment-total">
          <small>Processed today</small>
          <strong>UGX 18,420,000</strong>
          <span>+12.4% from yesterday</span>
        </div>
        <div className="payment-methods">
          <div>
            <b>Mobile money</b>
            <span>62%</span>
          </div>
          <div>
            <b>Cards</b>
            <span>28%</span>
          </div>
          <div>
            <b>Bank</b>
            <span>10%</span>
          </div>
        </div>
        <button
          className="transaction-row"
          type="button"
          onClick={() => activate("Amina Market payment details opened")}
        >
          <span className="transaction-avatar">AM</span>
          <p>
            <b>Amina Market</b>
            <small>MTN Mobile Money · 2 min ago</small>
          </p>
          <strong>UGX 248,000</strong>
          <i>Paid</i>
        </button>
        <button
          className="transaction-row"
          type="button"
          onClick={() => activate("Lakeside Kits payment details opened")}
        >
          <span className="transaction-avatar">LK</span>
          <p>
            <b>Lakeside Kits</b>
            <small>Visa · 8 min ago</small>
          </p>
          <strong>UGX 96,500</strong>
          <i>Paid</i>
        </button>
        {notice}
      </div>
    );

  if (icon === "chat")
    return (
      <div className="cap-ui chat-ui">
        <div className="cap-windowbar">
          <span>Support assistant</span>
          <span className="cap-live">Online</span>
        </div>
        <div className="chat-date">Today, 10:42</div>
        <div className="chat-bubble user-bubble">
          Can I track my application status?
        </div>
        <div className="chat-bubble bot-bubble">
          <span className="chat-avatar">RA</span>
          <p>
            Yes. Share your reference number and I will check the current stage
            securely.<small>Grounded in Application Support Guide</small>
          </p>
        </div>
        <div className="chat-suggestions">
          <button
            type="button"
            onClick={() =>
              activate("Tracking flow ready for reference AC-2048")
            }
          >
            Track application
          </button>
          <button
            type="button"
            onClick={() => activate("Human support handoff requested")}
          >
            Speak to a person
          </button>
        </div>
        <button
          className="chat-input"
          type="button"
          onClick={() => activate("Secure message composer opened")}
        >
          <span>Type a message...</span>
          <b>Send</b>
        </button>
        {notice}
      </div>
    );

  if (icon === "spark")
    return (
      <div className="cap-ui ml-ui">
        <div className="cap-windowbar">
          <span>Model performance</span>
          <span>v2.4</span>
        </div>
        <div className="ml-score">
          <div>
            <small>Prediction quality</small>
            <strong>94.2%</strong>
            <span>Validated</span>
          </div>
          <div className="score-ring">
            <b>94</b>
          </div>
        </div>
        <button
          className="ml-chart"
          type="button"
          aria-label="Inspect model performance trend"
          onClick={() => activate("Model trend inspection activated")}
        >
          <span style={{ height: "32%" }} />
          <span style={{ height: "48%" }} />
          <span style={{ height: "42%" }} />
          <span style={{ height: "64%" }} />
          <span style={{ height: "58%" }} />
          <span style={{ height: "77%" }} />
          <span style={{ height: "88%" }} />
          <span style={{ height: "82%" }} />
        </button>
        <div className="model-stats">
          <span>
            <small>Precision</small>
            <b>0.93</b>
          </span>
          <span>
            <small>Recall</small>
            <b>0.91</b>
          </span>
          <span>
            <small>Drift</small>
            <b>Low</b>
          </span>
        </div>
        {notice}
      </div>
    );

  if (icon === "chart")
    return (
      <div className="cap-ui dashboard-ui">
        <div className="cap-windowbar">
          <span>Executive overview</span>
          <span>Last 30 days</span>
        </div>
        <div className="dash-metrics">
          <button
            type="button"
            onClick={() => activate("Active user breakdown selected")}
          >
            <small>Active users</small>
            <b>12,840</b>
            <span>+18.2%</span>
          </button>
          <button
            type="button"
            onClick={() => activate("Completion analysis selected")}
          >
            <small>Completion</small>
            <b>87.6%</b>
            <span>+4.8%</span>
          </button>
          <button
            type="button"
            onClick={() => activate("Resolution analysis selected")}
          >
            <small>Resolution</small>
            <b>3.2h</b>
            <span>-22 min</span>
          </button>
        </div>
        <button
          className="dash-chart"
          type="button"
          aria-label="Open detailed performance chart"
          onClick={() => activate("Detailed performance view opened")}
        >
          <div className="chart-grid" />
          <svg
            viewBox="0 0 500 150"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 125 C60 118 78 88 130 96 S210 112 255 70 S335 78 375 40 S455 58 500 18" />
            <path
              className="area"
              d="M0 125 C60 118 78 88 130 96 S210 112 255 70 S335 78 375 40 S455 58 500 18 V150 H0Z"
            />
          </svg>
        </button>
        <div className="dash-foot">
          <span>Jan 01</span>
          <span>Jan 15</span>
          <span>Jan 30</span>
        </div>
        {notice}
      </div>
    );

  if (icon === "globe")
    return (
      <div className="cap-ui public-ui">
        <div className="cap-windowbar">
          <span>Citizen service portal</span>
          <span className="cap-live">Accessible</span>
        </div>
        <div className="public-welcome">
          <span>Good morning</span>
          <h3>How can we help today?</h3>
        </div>
        <div className="public-actions">
          <button
            type="button"
            onClick={() => activate("Accessible service application started")}
          >
            <span>01</span>
            <p>
              <b>Apply for a service</b>
              <small>Clear, guided application</small>
            </p>
            <ArrowRight size={18} />
          </button>
          <button
            type="button"
            onClick={() => activate("Request AC-2048 tracking opened")}
          >
            <span>02</span>
            <p>
              <b>Track your request</b>
              <small>See progress and next steps</small>
            </p>
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="case-status">
          <span>
            <Check size={17} />
          </span>
          <p>
            <b>Application AC-2048</b>
            <small>Review completed · Notification sent</small>
          </p>
          <i>Complete</i>
        </div>
        {notice}
      </div>
    );

  return (
    <div className="cap-ui product-ui">
      <div className="cap-windowbar">
        <span>Operations workspace</span>
        <span className="cap-live">12 active</span>
      </div>
      <div className="product-layout">
        <aside>
          <b>Workspace</b>
          <span className="active">Overview</span>
          <span>Requests</span>
          <span>Customers</span>
          <span>Reports</span>
        </aside>
        <section>
          <div className="product-heading">
            <div>
              <small>Monday overview</small>
              <h3>Work that needs attention</h3>
            </div>
            <button
              type="button"
              onClick={() => activate("New request workspace opened")}
            >
              New request
            </button>
          </div>
          <div className="work-cards">
            <button
              type="button"
              onClick={() => activate("Review queue filtered")}
            >
              <span className="work-icon">8</span>
              <p>
                <b>Awaiting review</b>
                <small>3 due today</small>
              </p>
            </button>
            <button
              type="button"
              onClick={() => activate("Active work queue filtered")}
            >
              <span className="work-icon">24</span>
              <p>
                <b>In progress</b>
                <small>Across 4 teams</small>
              </p>
            </button>
          </div>
          <button
            className="workflow-row"
            type="button"
            onClick={() => activate("Partner onboarding request opened")}
          >
            <span>RF-1084</span>
            <p>
              <b>Partner onboarding</b>
              <small>Finance review</small>
            </p>
            <i>In progress</i>
          </button>
          <button
            className="workflow-row"
            type="button"
            onClick={() => activate("Account update request opened")}
          >
            <span>RF-1083</span>
            <p>
              <b>Account update</b>
              <small>Operations</small>
            </p>
            <i>Ready</i>
          </button>
        </section>
      </div>
      {notice}
    </div>
  );
}

export default function ServiceDetailPage({
  service,
  detail,
  data,
  previous,
  next,
}: {
  service: Service;
  detail: ServiceDetail;
  data: SiteData;
  previous: Service;
  next: Service;
}) {
  const Icon = serviceIcons[service.icon] || serviceIcons.browser;
  const subject = encodeURIComponent(`${service.title} project inquiry`);
  const whatsapp = data.whatsapp.replace(/\D/g, "");
  return (
    <div className="capability-page">
      <header className="cap-header">
        <div className="cap-shell cap-header-inner">
          <Link href="/#expertise" className="cap-back">
            <ArrowLeft size={17} /> Back to expertise
          </Link>
          <Link href="/" className="cap-brand" aria-label="Roggers Anguzu home">
            <span>{data.shortName}</span>
            <b>{data.name}</b>
          </Link>
          <a href="#cap-contact" className="cap-header-cta">
            Discuss this capability <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <main>
        <section className="cap-hero cap-shell">
          <div className="cap-hero-copy">
            <div className="cap-kicker">
              <span className="cap-icon">
                <Icon size={22} />
              </span>
              {detail.kicker}
            </div>
            <h1>{service.title}</h1>
            <p className="cap-promise">{detail.promise}</p>
            <p className="cap-audience">{detail.audience}</p>
            <div className="cap-actions">
              <a
                className="button"
                href={`mailto:${data.email}?subject=${subject}`}
              >
                Discuss your project <ArrowRight size={18} />
              </a>
              <a
                className="cap-text-link"
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi Roggers, I would like to discuss ${service.title}.`)}`}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsApp size={18} /> Start on WhatsApp
              </a>
            </div>
            <ul className="cap-tags">
              {service.capabilities.map((capability) => (
                <li key={capability}>
                  <Check size={14} />
                  {capability}
                </li>
              ))}
            </ul>
          </div>
          <div className="cap-preview-wrap">
            <div className="cap-preview-label">
              <span>Interface concept</span>
              <span>Designed for the context</span>
            </div>
            <ContextPreview icon={service.icon} />
            <div className="cap-preview-note">
              <span>Fast</span>
              <span>Accessible</span>
              <span>Secure by design</span>
            </div>
          </div>
        </section>

        <section className="cap-outcome-strip">
          <div className="cap-shell">
            <span>What success looks like</span>
            {detail.outcomes.map((outcome, index) => (
              <div key={outcome}>
                <small>0{index + 1}</small>
                <b>{outcome}</b>
              </div>
            ))}
          </div>
        </section>

        <section className="cap-section cap-shell">
          <div className="cap-section-heading">
            <div>
              <span className="eyebrow">What I build</span>
              <h2>A complete system, not an isolated screen.</h2>
            </div>
            <p>
              Strategy, interface design, engineering, data, and deployment stay
              connected from the first decision to day-to-day use.
            </p>
          </div>
          <div className="deliverable-grid">
            {detail.deliverables.map((item, index) => (
              <a
                href="#cap-contact"
                key={item.title}
                aria-label={`Discuss ${item.title}`}
              >
                <article>
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small>
                    Discuss this deliverable <ArrowUpRight size={13} />
                  </small>
                </article>
              </a>
            ))}
          </div>
        </section>

        <section className="cap-process">
          <div className="cap-shell">
            <div className="cap-section-heading">
              <div>
                <span className="eyebrow">Working together</span>
                <h2>Clear from discovery to deployment.</h2>
              </div>
              <p>
                Every engagement is adapted to the risk, users, and stage of the
                product, with useful progress visible throughout.
              </p>
            </div>
            <div className="process-grid">
              {detail.stages.map((stage) => (
                <article key={stage.number}>
                  <span>{stage.number}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cap-section cap-shell cap-faq-section">
          <div>
            <span className="eyebrow">Practical answers</span>
            <h2>Before we begin.</h2>
            <p>
              Good projects start with shared expectations and direct
              conversations.
            </p>
          </div>
          <div className="cap-faqs">
            {detail.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <span>+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cap-cta cap-shell" id="cap-contact">
          <div>
            <span className="eyebrow">
              Open to contracts and collaborations
            </span>
            <h2>Have a demanding problem worth solving?</h2>
            <p>
              Tell me what is not working today, who it affects, and what a
              better outcome should look like.
            </p>
          </div>
          <div className="cap-cta-actions">
            <a
              className="button light-button"
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi Roggers, I would like to start a conversation about ${service.title}.`)}`}
              target="_blank"
              rel="noreferrer"
            >
              Start the conversation <WhatsApp size={18} />
            </a>
            <a
              href={`mailto:${data.email}?subject=${subject}`}
              className="cap-cta-email"
            >
              Or send an email <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <nav
          className="service-pagination cap-shell"
          aria-label="Other capabilities"
        >
          <Link href={`/services/${serviceSlug(previous)}`}>
            <small>
              <ArrowLeft size={14} /> Previous capability
            </small>
            <b>{previous.title}</b>
          </Link>
          <Link href={`/services/${serviceSlug(next)}`}>
            <small>
              Next capability <ArrowRight size={14} />
            </small>
            <b>{next.title}</b>
          </Link>
        </nav>
      </main>
      <footer className="cap-footer">
        <div className="cap-shell">
          <span>
            © {new Date().getFullYear()} {data.name}
          </span>
          <Link href="/#expertise">All capabilities</Link>
          <a href={`mailto:${data.email}`}>{data.email}</a>
        </div>
      </footer>
    </div>
  );
}
