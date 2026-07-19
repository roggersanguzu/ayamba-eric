"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import type { SiteData } from "@/lib/types";
import { serviceSlug } from "@/lib/service-details";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Close,
  Copy,
  ExternalLink,
  Linkedin,
  MapPin,
  Menu,
  Moon,
  Phone,
  RotateCcw,
  Search,
  serviceIcons,
  Terminal,
  WhatsApp,
  XIcon,
} from "./icons";
import ThemeToggle from "./theme-toggle";

const navigation = [
  ["Expertise", "#expertise"],
  ["Code", "#code"],
  ["Work", "#work"],
  ["About", "#about"],
  ["Contact", "#contact"],
];
const typingPhrases = [
  "business web applications.",
  "secure payment integrations.",
  "useful AI assistants.",
  "intelligent data systems.",
];
const codeSnippets = [
  {
    id: "payments",
    label: "Payment flow",
    file: "payments.ts",
    description:
      "Provider-neutral payment orchestration with clear state and one predictable result.",
    code: `type PaymentState = "pending" | "paid" | "failed";

interface PaymentProvider {
  charge(request: ChargeRequest): Promise<Receipt>;
}

async function settlePayment(
  provider: PaymentProvider,
  request: ChargeRequest,
): Promise<PaymentState> {
  const receipt = await provider.charge(request);
  return receipt.confirmed ? "paid" : "failed";
}`,
  },
  {
    id: "assistant",
    label: "AI assistant",
    file: "assistant.ts",
    description:
      "A bounded business assistant that retrieves evidence before it produces an answer.",
    code: `interface KnowledgeSource {
  search(query: string): Promise<Evidence[]>;
}

class BusinessAssistant<T extends KnowledgeSource> {
  constructor(private readonly source: T) {}

  async answer(question: string) {
    const evidence = await this.source.search(question);
    return respondWithCitations(question, evidence);
  }
}`,
  },
  {
    id: "polymorphism",
    label: "Polymorphism",
    file: "notifications.ts",
    description:
      "One stable contract, multiple delivery channels. The caller stays simple as the system grows.",
    code: `interface DeliveryChannel {
  send(message: Message): Promise<void>;
}

class SmsChannel implements DeliveryChannel {
  async send(message: Message) { /* send SMS */ }
}

class EmailChannel implements DeliveryChannel {
  async send(message: Message) { /* send email */ }
}

const notify = (channel: DeliveryChannel, message: Message) =>
  channel.send(message);`,
  },
];

type AccessPreferences = {
  contrast: boolean;
  text: boolean;
  readable: boolean;
  links: boolean;
  motion: boolean;
  spacing: boolean;
};

const initialAccess: AccessPreferences = {
  contrast: false,
  text: false,
  readable: false,
  links: false,
  motion: false,
  spacing: false,
};

function subscribeToMotionPreference(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useSystemReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function Header({
  data,
  onAccessibility,
  onCommand,
}: {
  data: SiteData;
  onAccessibility: () => void;
  onCommand: () => void;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner page-shell">
        <a href="#top" className="brand" aria-label={`${data.name}, home`}>
          <span className="brand-mark">{data.shortName}</span>
          <span className="brand-copy">
            <b>{data.name}</b>
            <small>Software Developer</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="command-button"
            onClick={onCommand}
            aria-label="Open command palette"
          >
            <Search size={16} />
            <span>Navigate</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button className="access-button" onClick={onAccessibility}>
            <Accessibility size={18} />
            <span>Accessibility</span>
          </button>
          <ThemeToggle />
          <button
            className="icon-button menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
      <div
        className={`mobile-panel ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map(([label, href], index) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </nav>
        <div className="mobile-panel-footer">
          <p>{data.availability}</p>
          <a href={`mailto:${data.email}`}>{data.email}</a>
        </div>
      </div>
    </header>
  );
}

function AccessibilityPanel({
  open,
  preferences,
  onChange,
  onClose,
}: {
  open: boolean;
  preferences: AccessPreferences;
  onChange: (next: AccessPreferences) => void;
  onClose: () => void;
}) {
  const options: [keyof AccessPreferences, string, string][] = [
    [
      "contrast",
      "High contrast",
      "Strengthen text, borders, and focus indicators.",
    ],
    ["text", "Larger text", "Increase text size throughout the experience."],
    [
      "readable",
      "Readable type",
      "Use a highly legible typeface and remove italics.",
    ],
    [
      "links",
      "Highlight links",
      "Underline interactive text and navigation links.",
    ],
    [
      "motion",
      "Reduce motion",
      "Pause typing, floating, and transition effects.",
    ],
    ["spacing", "Text spacing", "Increase line, word, and letter spacing."],
  ];
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <>
      <button
        className="access-backdrop"
        aria-label="Close accessibility settings"
        onClick={onClose}
      />
      <aside
        className="access-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="access-title"
      >
        <div className="access-panel-head">
          <div>
            <span className="section-index">INCLUSIVE EXPERIENCE</span>
            <h2 id="access-title">Accessibility</h2>
          </div>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close accessibility settings"
          >
            <Close />
          </button>
        </div>
        <p className="access-intro">
          Adjust this portfolio to suit how you read, navigate, and process
          motion. Your choices remain on this device.
        </p>
        <div className="access-options">
          {options.map(([key, label, description]) => (
            <button
              key={key}
              className={preferences[key] ? "active" : ""}
              aria-pressed={preferences[key]}
              onClick={() =>
                onChange({ ...preferences, [key]: !preferences[key] })
              }
            >
              <span>
                <b>{label}</b>
                <small>{description}</small>
              </span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          className="access-reset"
          onClick={() => onChange(initialAccess)}
        >
          <RotateCcw size={17} /> Reset preferences
        </button>
        <p className="access-note">
          This site also supports keyboard navigation, visible focus states,
          semantic landmarks, screen readers, zoom, and your system motion
          preference.
        </p>
      </aside>
    </>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const available =
          document.documentElement.scrollHeight - window.innerHeight;
        setProgress(
          available > 0 ? Math.min(window.scrollY / available, 1) : 0,
        );
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    frame = requestAnimationFrame(update);
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

function CommandPalette({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: SiteData;
}) {
  const [query, setQuery] = useState("");
  const commands = [
    ["Expertise", "Review technical capabilities", "#expertise"],
    ["Code studio", "Open implementation examples", "#code"],
    ["Selected work", "Browse live products", "#work"],
    ["About Roggers", "Read the developer profile", "#about"],
    ["Contact", "Discuss a contract or collaboration", "#contact"],
    ["Admin studio", "Manage portfolio content", "/admin"],
  ];
  const filtered = commands.filter((command) =>
    `${command[0]} ${command[1]}`.toLowerCase().includes(query.toLowerCase()),
  );
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, onClose]);
  if (!open) return null;

  function toggleTheme() {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    window.dispatchEvent(new Event("portfolio-theme-change"));
    onClose();
  }

  return (
    <>
      <button
        className="command-backdrop"
        aria-label="Close command palette"
        onClick={onClose}
      />
      <section
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
      >
        <div className="command-search">
          <Search size={19} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages and actions"
            aria-label="Search commands"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="command-results">
          <span>QUICK NAVIGATION</span>
          {filtered.map(([label, description, href]) => (
            <a href={href} key={href} onClick={onClose}>
              <div>
                <b>{label}</b>
                <small>{description}</small>
              </div>
              <ArrowRight size={17} />
            </a>
          ))}
          {filtered.length === 0 && <p>No matching destination.</p>}
        </div>
        <div className="command-actions">
          <button onClick={toggleTheme}>
            <Moon size={16} />
            Toggle light or dark theme
          </button>
          <a href={`mailto:${data.email}`} onClick={onClose}>
            Email Roggers <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </>
  );
}

function TypingLine({ paused }: { paused: boolean }) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (paused) return;
    const phrase = typingPhrases[phraseIndex];
    const complete = text === phrase;
    const empty = text === "";
    const delay = complete ? 1500 : deleting ? 28 : 52;
    const timer = window.setTimeout(() => {
      if (complete) return setDeleting(true);
      if (deleting && empty) {
        setDeleting(false);
        setPhraseIndex((current) => (current + 1) % typingPhrases.length);
        return;
      }
      setText(phrase.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, phraseIndex, paused]);
  return (
    <div className="typing-line">
      <span>Specialized in</span>
      <strong aria-hidden="true">
        {paused ? typingPhrases[0] : text}
        <i />
      </strong>
      <span className="sr-only">
        Specialized in business web applications, secure payment integrations,
        useful AI assistants, and intelligent data systems.
      </span>
    </div>
  );
}

function Hero({
  data,
  reduceMotion,
}: {
  data: SiteData;
  reduceMotion: boolean;
}) {
  return (
    <section className="hero page-shell" id="top">
      <div className="hero-glow" />
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow entrance">
            <span className="status-dot" /> {data.role}
          </div>
          <h1 className="entrance delay-1">
            {data.heroTitle} <em>{data.heroAccent}</em>
          </h1>
          <p className="hero-description entrance delay-2">
            {data.heroDescription}
          </p>
          <div className="entrance delay-2">
            <TypingLine paused={reduceMotion} />
          </div>
          <div className="hero-actions entrance delay-3">
            <a className="button" href="#work">
              View selected work <ArrowRight />
            </a>
            <a className="text-link" href="#contact">
              Discuss a collaboration <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-portrait entrance delay-2">
          <div className="portrait-light" aria-hidden="true" />
          <div className="portrait-frame">
            <Image
              src="/images/roggers-anguzu-profile.webp"
              alt="Roggers Anguzu, software developer"
              width={919}
              height={1711}
              priority
              sizes="(max-width: 980px) 70vw, 35vw"
            />
          </div>
          <div className="hero-signal signal-one" aria-hidden="true">
            <span>30+</span>
            <small>Products delivered</small>
          </div>
          <div className="hero-signal signal-two" aria-hidden="true">
            <i />
            <span>Available</span>
            <small>Worldwide</small>
          </div>
          <div className="portrait-caption">
            <span>Based in East Africa</span>
            <b>Available worldwide</b>
          </div>
          <div className="portrait-seal">
            <span>RA</span>
            <small>
              ENGINEER
              <br />
              BUILDER
            </small>
          </div>
        </div>
      </div>
      <div className="hero-footer entrance delay-3">
        <div>
          <MapPin size={17} />
          <span>{data.location}</span>
        </div>
        <a href="#expertise">
          Explore capabilities <span className="scroll-line" />
        </a>
      </div>
    </section>
  );
}

function Expertise({ data }: { data: SiteData }) {
  return (
    <section className="section page-shell" id="expertise">
      <div className="section-heading reveal">
        <div>
          <span className="section-index">01 / EXPERTISE</span>
          <h2>
            Technical depth.
            <br />
            <em>Business clarity.</em>
          </h2>
        </div>
        <p>
          I work across strategy, design, engineering, data, and deployment.
          Every system stays coherent from the first interaction to the final
          report.
        </p>
      </div>
      <div className="service-grid">
        {data.services.map((service, index) => {
          const Icon = serviceIcons[service.icon] || serviceIcons.browser;
          return (
            <Link
              className="service-card reveal"
              href={""} //After Broken Screen Resolution Fixed is when to activate
              aria-label={`Explore ${service.title}`}
              style={{ "--delay": `${index * 55}ms` } as CSSProperties}
              key={service.title}
            >
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={25} />
                </span>
                <small>0{index + 1}</small>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.capabilities.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    {item}
                  </li>
                ))}
              </ul>
              <span className="service-action">
                Explore capability <ArrowUpRight size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function CodeShowcase() {
  const [activeId, setActiveId] = useState(codeSnippets[0].id);
  const [copied, setCopied] = useState(false);
  const active =
    codeSnippets.find((snippet) => snippet.id === activeId) || codeSnippets[0];

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(active.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="section code-section" id="code">
      <div className="morphism-shape shape-one" />
      <div className="morphism-shape shape-two" />
      <div className="page-shell code-layout">
        <div className="code-story reveal">
          <span className="section-index">02 / INSIDE THE BUILD</span>
          <h2>
            Clear code.
            <br />
            <em>Flexible systems.</em>
          </h2>
          <p>
            A small view into how I structure production software. Strong
            contracts keep complex integrations understandable, testable, and
            ready to evolve.
          </p>
          <div className="code-principles">
            <div>
              <span>01</span>
              <p>
                <b>Typed boundaries</b>Failures surface early and integrations
                stay explicit.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <b>Composable design</b>Small units can change without
                disturbing the whole system.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <b>Practical polymorphism</b>Shared contracts support multiple
                implementations cleanly.
              </p>
            </div>
          </div>
        </div>
        <div className="editor-wrap reveal">
          <div className="editor-glass">
            <div className="editor-titlebar">
              <div className="window-controls">
                <i />
                <i />
                <i />
              </div>
              <span>
                <Terminal size={14} /> roggers-portfolio / src
              </span>
              <button onClick={copyCode} aria-label="Copy active code snippet">
                <Copy size={15} />
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div
              className="editor-tabs"
              role="tablist"
              aria-label="Code examples"
            >
              {codeSnippets.map((snippet) => (
                <button
                  key={snippet.id}
                  role="tab"
                  aria-selected={snippet.id === activeId}
                  className={snippet.id === activeId ? "active" : ""}
                  onClick={() => {
                    setActiveId(snippet.id);
                    setCopied(false);
                  }}
                >
                  <span className="ts-file">TS</span>
                  {snippet.label}
                </button>
              ))}
            </div>
            <div className="editor-body">
              <aside aria-label="Code file explorer">
                <span>EXPLORER</span>
                <b>PORTFOLIO</b>
                {codeSnippets.map((snippet) => (
                  <button
                    key={snippet.id}
                    className={snippet.id === activeId ? "active" : ""}
                    onClick={() => setActiveId(snippet.id)}
                  >
                    <span>TS</span>
                    {snippet.file}
                  </button>
                ))}
              </aside>
              <div className="code-pane">
                <div className="code-file-label">
                  <span>{active.file}</span>
                  <small>{active.description}</small>
                </div>
                <pre aria-label={`${active.label} TypeScript example`}>
                  <code>{active.code}</code>
                </pre>
              </div>
            </div>
            <div className="editor-status">
              <span>main*</span>
              <span>TypeScript&nbsp;&nbsp; UTF-8&nbsp;&nbsp; Ln 1, Col 1</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work({ data }: { data: SiteData }) {
  const [filter, setFilter] = useState("All");
  const categories = [
    "All",
    ...Array.from(new Set(data.projects.map((project) => project.category))),
  ];
  const visibleProjects =
    filter === "All"
      ? data.projects
      : data.projects.filter((project) => project.category === filter);
  return (
    <section className="section work-section" id="work">
      <div className="page-shell">
        <div className="work-intro reveal">
          <div>
            <span className="section-index">03 / SELECTED WORK</span>
            <h2>
              Useful systems.
              <br />
              <em>Built for real work.</em>
            </h2>
          </div>
          <div className="work-context">
            <p>
              Live products serving public institutions, communities,
              travellers, and customers across East Africa. Every card opens the
              working project.
            </p>
            <div className="work-facts">
              <div>
                <strong>{String(data.projects.length).padStart(2, "0")}</strong>
                <span>Live products</span>
              </div>
              <div>
                <strong>05</strong>
                <span>Service sectors</span>
              </div>
              <div>
                <strong>EA</strong>
                <span>Regional focus</span>
              </div>
            </div>
            <div className="work-sectors">
              <span>Government</span>
              <span>Environment</span>
              <span>Safety</span>
              <span>Mobility</span>
              <span>Commerce</span>
            </div>
          </div>
        </div>
        <div
          className="project-filters reveal"
          role="group"
          aria-label="Filter projects by sector"
        >
          {categories.map((category) => (
            <button
              key={category}
              className={filter === category ? "active" : ""}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
              <span>
                {category === "All"
                  ? data.projects.length
                  : data.projects.filter(
                      (project) => project.category === category,
                    ).length}
              </span>
            </button>
          ))}
        </div>
        <div className="project-grid-v2" aria-live="polite">
          {visibleProjects.map((project, index) => {
            const image = project.image || "";
            return (
              <a
                className="project-card-v2 visible"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                key={project.id}
                aria-label={`Open ${project.title} in a new tab`}
              >
                <div className="project-card-visual">
                  {image ? (
                    <Image
                      src={image}
                      alt={`Visual for ${project.title}`}
                      fill
                      sizes="(max-width: 980px) 100vw, 50vw"
                    />
                  ) : (
                    <span>{project.title.slice(0, 2).toUpperCase()}</span>
                  )}
                  <div className="project-card-top">
                    <span>0{index + 1}</span>
                    <span>{project.category}</span>
                    <ExternalLink size={17} />
                  </div>
                </div>
                <div className="project-card-copy">
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-row">
                    {project.technologies.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="project-card-action">
                  <span>View live project</span>
                  <ArrowUpRight />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About({ data }: { data: SiteData }) {
  const principles = [
    [
      "01",
      "Clarity over complexity",
      "The best systems make sophisticated work feel direct, predictable, and easy to trust.",
    ],
    [
      "02",
      "Outcomes over output",
      "Every feature should move a meaningful metric, reduce risk, or remove friction for a real person.",
    ],
    [
      "03",
      "Built to evolve",
      "Sound architecture gives organizations room to learn, expand, and respond without starting over.",
    ],
  ];
  return (
    <section className="section page-shell about-section" id="about">
      <div className="about-heading reveal">
        <div>
          <span className="section-index">04 / ABOUT</span>
          <h2>
            Engineering with
            <br />
            <em>practical judgment.</em>
          </h2>
        </div>
        <p>
          Strong software is not only technically correct. It must fit the
          people, decisions, and operating realities around it.
        </p>
      </div>
      <div className="about-profile-grid">
        <div className="about-photo-card reveal">
          <Image
            src="/images/roggers-anguzu-profile.webp"
            alt="Roggers Anguzu"
            fill
            sizes="(max-width: 900px) 100vw, 38vw"
          />
          <div className="about-photo-caption">
            <span>
              <i className="status-dot" />
              Available for collaboration
            </span>
            <b>Uganda / Kenya / Remote</b>
          </div>
        </div>
        <div className="about-content reveal">
          <p className="about-lead">{data.about}</p>
          <div className="stats">
            <div>
              <strong>{data.yearsExperience}</strong>
              <span>Years building</span>
            </div>
            <div>
              <strong>{data.projectsDelivered}</strong>
              <span>Projects delivered</span>
            </div>
            <div>
              <strong>{data.sectorsServed}</strong>
              <span>Sectors served</span>
            </div>
          </div>
          <div className="principles">
            {principles.map(([number, title, text]) => (
              <div className="principle" key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="skill-cloud">
            {data.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const steps = [
    {
      title: "Discovery & alignment",
      intro:
        "Before a line of production code is written, I establish what the system must change for the organization and the people who will use it.",
      work: "Stakeholder conversations, workflow mapping, user needs, constraints, data considerations, risks, and measurable success criteria.",
      result:
        "A shared brief, prioritized scope, and a delivery path grounded in reality.",
    },
    {
      title: "Architecture & experience",
      intro:
        "I translate the brief into a system that is technically sound and straightforward for people to navigate.",
      work: "Information architecture, interaction flows, data models, integration boundaries, security decisions, and responsive interface prototypes.",
      result:
        "A validated blueprint that reduces ambiguity before expensive implementation begins.",
    },
    {
      title: "Engineering & validation",
      intro:
        "The product is built in focused increments, with working software available early enough to learn from it.",
      work: "Frontend and backend engineering, integrations, accessibility, performance, responsive testing, error handling, and stakeholder reviews.",
      result:
        "A dependable release, not a fragile demo. The critical journeys are verified.",
    },
    {
      title: "Launch & continuous improvement",
      intro:
        "Deployment is the beginning of useful evidence. I prepare the system for operation and make improvement deliberate.",
      work: "Production deployment, monitoring, analytics, handover documentation, team guidance, feedback review, and prioritized iteration.",
      result:
        "A maintainable product that can evolve as usage, policy, and business needs change.",
    },
  ];
  return (
    <section className="section approach-section">
      <div className="page-shell">
        <div className="section-heading reveal">
          <div>
            <span className="section-index">05 / APPROACH</span>
            <h2>
              A disciplined path
              <br />
              <em>from need to impact.</em>
            </h2>
          </div>
          <p>
            Close collaboration, frequent proof, and clear decisions at every
            stage keep progress visible and risk manageable.
          </p>
        </div>
        <div className="approach-list">
          {steps.map((step, index) => (
            <details
              className="approach-item reveal"
              key={step.title}
              open={index === 0}
            >
              <summary>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <div className="summary-icon">
                  <ChevronDown />
                </div>
              </summary>
              <div className="approach-answer">
                <div>
                  <p className="approach-intro">{step.intro}</p>
                  <div className="approach-columns">
                    <p>
                      <b>What happens</b>
                      {step.work}
                    </p>
                    <p>
                      <b>What you receive</b>
                      {step.result}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ data }: { data: SiteData }) {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-orbit" />
      <div className="page-shell contact-inner reveal">
        <div className="eyebrow">
          <span className="status-dot" />
          {data.availability}
        </div>
        <h2>
          Let&apos;s build something
          <br />
          <em>useful and enduring.</em>
        </h2>
        <p>
          For web platforms, payment systems, AI assistants, machine-learning
          products, or decision-ready data experiences, tell me what your
          organization needs to accomplish.
        </p>
        <a
          className="contact-email"
          href={`mailto:${data.email}?subject=Collaboration enquiry for Roggers`}
        >
          {data.email}
          <ArrowUpRight />
        </a>
        <div className="contact-options">
          <a href={`tel:${data.ugandaPhone.replace(/\s/g, "")}`}>
            <Phone />
            <span>
              <small>Uganda 🇺🇬</small>
              {data.ugandaPhone}
            </span>
          </a>
          <a href={`tel:${data.kenyaPhone.replace(/\s/g, "")}`}>
            <Phone />
            <span>
              <small>Kenya 🇰🇪</small>
              {data.kenyaPhone}
            </span>
          </a>
          <a href={data.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin />
            <span>
              <small>Connect on</small>LinkedIn
            </span>
          </a>
          <a href={data.x} target="_blank" rel="noopener noreferrer">
            <XIcon />
            <span>
              <small>Follow on</small>X / Twitter
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({ data }: { data: SiteData }) {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a className="brand" href="#top">
          <span className="brand-mark">{data.shortName}</span>
          <span className="brand-copy">
            <b>{data.name}</b>
            <small>Built with purpose.</small>
          </span>
        </a>
        <p>
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </p>
        <div>
          <a
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <a
            href={data.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
          >
            <XIcon />
          </a>
          <a href="/admin" aria-label="Admin login">
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio({ data }: { data: SiteData }) {
  const [accessOpen, setAccessOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [preferences, setPreferences] =
    useState<AccessPreferences>(initialAccess);
  const systemReducedMotion = useSystemReducedMotion();
  useEffect(() => {
    const stored = localStorage.getItem("portfolio-accessibility");
    if (!stored) return;
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreferences({ ...initialAccess, ...JSON.parse(stored) });
    } catch {
      localStorage.removeItem("portfolio-accessibility");
    }
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contrast = preferences.contrast ? "high" : "standard";
    root.dataset.textSize = preferences.text ? "large" : "standard";
    root.dataset.readable = preferences.readable ? "true" : "false";
    root.dataset.links = preferences.links ? "highlight" : "standard";
    root.dataset.motion = preferences.motion ? "reduce" : "standard";
    root.dataset.spacing = preferences.spacing ? "spacious" : "standard";
    localStorage.setItem(
      "portfolio-accessibility",
      JSON.stringify(preferences),
    );
  }, [preferences]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("visible"),
        ),
      { threshold: 0.1 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const whatsappUrl = `https://wa.me/${data.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Roggers, I would like to discuss a software project.")}`;
  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header
        data={data}
        onAccessibility={() => setAccessOpen(true)}
        onCommand={() => setCommandOpen(true)}
      />
      <main id="main-content">
        <Hero
          data={data}
          reduceMotion={preferences.motion || systemReducedMotion}
        />
        <Expertise data={data} />
        <CodeShowcase />
        <Work data={data} />
        <About data={data} />
        <Approach />
        <Contact data={data} />
      </main>
      <Footer data={data} />
      <AccessibilityPanel
        open={accessOpen}
        preferences={preferences}
        onChange={setPreferences}
        onClose={() => setAccessOpen(false)}
      />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        data={data}
      />
      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Roggers on WhatsApp"
      >
        <WhatsApp size={26} />
        <span>Let&apos;s chat</span>
      </a>
    </>
  );
}
