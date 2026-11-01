"use client";
import {
  Children,
  Fragment,
  useRef,
  cloneElement,
  isValidElement,
  useState,
  useEffect,
  type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import AdminMediaLibrary from "./admin-media-library";
import ThemeToggle from "./theme-toggle";
import {
  Browser,
  Edit,
  Card,
  Mail,
  Chart,
  ArrowUpRight,
  Search,
  LogOut,
  Check,
  Globe,
} from "./icons";
import "../app/admin-studio.css";
import "../app/media-library.css";
import type { SiteData, Project, MediaOverrides } from "@/lib/types";
const blank: Project = {
  id: "",
  title: "",
  summary: "",
  description: "",
  url: "",
  category: "Community",
  technologies: [],
  featured: false,
  createdAt: "",
  image: "",
};
type Message = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};
export default function AdminDashboard({
  initialData,
}: {
  initialData: SiteData;
}) {
  const router = useRouter();
  const signingOut = useRef(false);
  const [data, setData] = useState(initialData);
  const [tab, setTab] = useState("overview");
  const [mediaDirty, setMediaDirty] = useState(false);
  const [savedData, setSavedData] = useState(initialData);
  const [query, setQuery] = useState("");
  const [messageQuery, setMessageQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [editorOpen, setEditorOpen] = useState(false);
  const [inboxLoaded, setInboxLoaded] = useState(false);
  const [project, setProject] = useState<Project>(blank);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const profileSnapshot = (value: SiteData) =>
    JSON.stringify({ ...value, projects: [], updatedAt: undefined });
  const dirty = profileSnapshot(data) !== profileSnapshot(savedData);
  const projectDirty =
    JSON.stringify(project) !==
    JSON.stringify(
      project.id ? data.projects.find((item) => item.id === project.id) : blank,
    );
  useEffect(() => {
    function warn(event: BeforeUnloadEvent) {
      if (!signingOut.current && (dirty || projectDirty || mediaDirty)) {
        event.preventDefault();
        event.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, projectDirty, mediaDirty]);
  const filteredProjects = data.projects.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      `${item.title} ${item.summary} ${item.category}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const filteredMessages = messages.filter((item) =>
    `${item.name} ${item.email} ${item.subject} ${item.message}`
      .toLowerCase()
      .includes(messageQuery.toLowerCase()),
  );
  const sections = [
    {
      id: "overview",
      label: "Overview",
      icon: Browser,
      description: "A little care. A lasting impression.",
    },
    {
      id: "profile",
      label: "Profile & story",
      icon: Edit,
      description: "Shape the introduction to your work.",
    },
    {
      id: "education",
      label: "Education",
      icon: Card,
      description: "Your learning journey, in your own words.",
    },
    {
      id: "projects",
      label: "Projects",
      icon: Globe,
      description: "Share the work that moves communities forward.",
    },
    {
      id: "media",
      label: "Media library",
      icon: Browser,
      description: "The right photograph, in the right place.",
    },
    {
      id: "inbox",
      label: "Contact inbox",
      icon: Mail,
      description: "New conversations begin here.",
    },
  ];
  const currentSection = sections.find((section) => section.id === tab)!;
  function openEditor(item: Project = blank) {
    if (
      projectDirty &&
      !window.confirm("Discard the unsaved initiative changes?")
    )
      return;
    setProject(item);
    setEditorOpen(true);
    setTab("projects");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function closeEditor() {
    if (
      projectDirty &&
      !window.confirm("Discard the unsaved initiative changes?")
    )
      return;
    setProject(blank);
    setEditorOpen(false);
  }
  function signOut() {
    if (
      (dirty || projectDirty || mediaDirty) &&
      !window.confirm("Sign out and discard unsaved changes?")
    )
      return;
    perform(async () => {
      await request("/api/auth/logout", "POST");
      signingOut.current = true;
      // A full navigation clears cached authenticated server content after the cookie changes.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/admin/login");
    });
  }
  async function request(url: string, method: string, body?: unknown) {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const result = await response.json();
    if (!response.ok) throw Error(result.error || "Request failed.");
    return result;
  }
  async function perform(action: () => Promise<void>) {
    setBusy(true);
    setFailed(false);
    setNotice("");
    try {
      await action();
    } catch (e) {
      setFailed(true);
      setNotice(
        e instanceof Error ? e.message : "Unable to connect. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  function update(key: keyof SiteData, value: string) {
    setData((current) => ({ ...current, [key]: value }));
  }
  async function saveProfile(event: FormEvent) {
    event.preventDefault();
    await perform(async () => {
      const result = await request("/api/admin/site", "PUT", data);
      setData(result.data);
      setSavedData(result.data);
      setNotice(
        `${tab === "education" ? "Education" : "Profile"} saved. Your changes are live.`,
      );
      router.refresh();
    });
  }
  async function saveMedia(media: MediaOverrides) {
    setBusy(true);
    setFailed(false);
    setNotice("");
    try {
      const result = await request("/api/admin/site", "PUT", { media });
      setData((current) => ({
        ...current,
        media: result.data.media,
        updatedAt: result.data.updatedAt,
      }));
      setSavedData((current) => ({
        ...current,
        media: result.data.media,
        updatedAt: result.data.updatedAt,
      }));
      setNotice(
        "Media saved. Photos and logos are updated throughout the site.",
      );
      router.refresh();
    } catch (error) {
      setFailed(true);
      setNotice(
        error instanceof Error ? error.message : "Unable to publish media.",
      );
      throw error;
    } finally {
      setBusy(false);
    }
  }
  async function saveProject(event: FormEvent) {
    event.preventDefault();
    await perform(async () => {
      const result = await request(
        project.id
          ? `/api/admin/site/${encodeURIComponent(project.id)}`
          : "/api/admin/site",
        project.id ? "PUT" : "POST",
        project,
      );
      setData((current) => ({
        ...current,
        projects: result.data.projects,
        updatedAt: result.data.updatedAt,
      }));
      setSavedData((current) => ({
        ...current,
        updatedAt: result.data.updatedAt,
      }));
      setProject(blank);
      setEditorOpen(false);
      setNotice("Initiative saved and published.");
      router.refresh();
    });
  }
  async function upload(
    file: File | undefined,
    target: "profile" | "project" | "cv",
  ) {
    if (!file) return;
    await perform(async () => {
      const payload = new FormData();
      payload.set("file", file);
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: payload,
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error || "Upload failed.");
      if (target === "project")
        setProject((current) => ({ ...current, image: result.url }));
      else update(target === "profile" ? "profileImage" : "cvUrl", result.url);
      setNotice("Uploaded. Save your changes to publish.");
    });
  }
  async function inbox() {
    setTab("inbox");
    await perform(async () => {
      const result = await request("/api/admin/messages", "GET");
      setMessages(result.messages);
      setInboxLoaded(true);
    });
  }
  return (
    <main className="admin-page studio-dashboard">
      <aside className="studio-sidebar" aria-label="Content studio">
        <Link href="/" className="studio-wordmark">
          <span>ea.</span>
          <b>
            Eric Ayamba<small>CONTENT STUDIO</small>
          </b>
        </Link>
        <div className="studio-workspace-label">YOUR WORKSPACE</div>
        <nav aria-label="Studio sections">
          {sections.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              disabled={busy}
              aria-current={tab === id ? "page" : undefined}
              onClick={() => (id === "inbox" ? inbox() : setTab(id))}
            >
              <Icon size={19} />
              <span>{label}</span>
              {id === "projects" && <small>{data.projects.length}</small>}
            </button>
          ))}
        </nav>
        <div className="studio-sidebar-bottom">
          <div className="studio-tip">
            <SparkMark />
            <b>People. Purpose. Possibility.</b>
            <p>Keep your story current. Let your work speak.</p>
            <Link href="/" target="_blank">
              Open portfolio <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="studio-account">
            {data.profileImage && (
              <Image
                src={data.profileImage}
                width={38}
                height={38}
                alt=""
                unoptimized
              />
            )}
            <span>
              <b>{data.name}</b>
              <small>Portfolio administrator</small>
            </span>
          </div>
          <button
            className="admin-ghost studio-signout"
            disabled={busy}
            onClick={signOut}
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>
      <div className="studio-main">
        <header className="studio-topbar">
          <div>
            <span>Workspace</span>
            <span>/</span>
            <b>{currentSection.label}</b>
          </div>
          <div className="studio-top-actions">
            <ThemeToggle />
            <button
              type="button"
              className="admin-ghost studio-mobile-signout"
              aria-label="Sign out"
              disabled={busy}
              onClick={signOut}
            >
              <LogOut size={17} />
            </button>
            <Link href="/" target="_blank" className="admin-ghost">
              View portfolio <ArrowUpRight size={16} />
            </Link>
          </div>
        </header>
        <div className="studio-content" aria-busy={busy}>
          <div className="studio-heading">
            <div>
              <span className="studio-eyebrow">
                ERIC AYAMBA / CONTENT STUDIO
              </span>
              <h1>
                {tab === "overview"
                  ? "Make your next chapter count."
                  : currentSection.label}
              </h1>
              <p>{currentSection.description}</p>
            </div>
            <span
              className={`studio-save-status ${dirty || projectDirty || mediaDirty ? "is-dirty" : ""}`}
            >
              <span />
              {busy
                ? "Working..."
                : dirty || projectDirty || mediaDirty
                  ? "Unsaved changes"
                  : "All changes saved"}
            </span>
          </div>
          {notice && (
            <div
              className={failed ? "admin-error" : "admin-success"}
              role={failed ? "alert" : "status"}
            >
              {notice}
            </div>
          )}
          <div hidden={tab !== "media"}>
            <AdminMediaLibrary
              initialMedia={initialData.media || {}}
              busy={busy}
              onDirtyChange={setMediaDirty}
              onBusyChange={setBusy}
              onPublish={saveMedia}
            />
          </div>
          {tab === "overview" && (
            <>
              <section className="studio-welcome">
                <div>
                  <span className="studio-eyebrow">
                    YOUR STORY, IN GOOD HANDS
                  </span>
                  <h2>
                    A home for the work
                    <br />
                    that matters.
                  </h2>
                  <p>
                    Bring your community initiatives, milestones and ideas
                    together. This is where you keep your portfolio growing.
                  </p>
                  <button className="button" onClick={() => openEditor()}>
                    <Plus size={17} />
                    Create an initiative
                  </button>
                </div>
                <div className="studio-welcome-portrait">
                  {data.profileImage && (
                    <Image
                      src={data.profileImage}
                      alt={data.name}
                      width={190}
                      height={190}
                      unoptimized
                    />
                  )}
                  <span>
                    <Check size={14} /> Your personal portfolio
                  </span>
                </div>
              </section>
              <div className="studio-stats">
                {[
                  {
                    label: "Published initiatives",
                    value: data.projects.length,
                    icon: Globe,
                    tab: "projects",
                  },
                  {
                    label: "Featured stories",
                    value: data.projects.filter((p) => p.featured).length,
                    icon: Chart,
                    tab: "projects",
                  },
                  {
                    label: "Education entries",
                    value: data.education.length,
                    icon: Card,
                    tab: "education",
                  },
                ].map(({ label, value, icon: Icon, tab: target }) => (
                  <button key={label} onClick={() => setTab(target)}>
                    <span className="studio-stat-icon">
                      <Icon size={21} />
                    </span>
                    <span>
                      <small>{label}</small>
                      <strong>{value.toString().padStart(2, "0")}</strong>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>
                ))}
              </div>
              <div className="studio-overview-grid">
                <section className="admin-card">
                  <div className="studio-card-heading">
                    <div>
                      <h2>Your published work</h2>
                      <p>A few of the stories on your portfolio.</p>
                    </div>
                    <button
                      className="studio-text-button"
                      onClick={() => setTab("projects")}
                    >
                      View all <ArrowUpRight size={16} />
                    </button>
                  </div>
                  {data.projects.slice(0, 3).map((item) => (
                    <button
                      className="studio-recent"
                      key={item.id}
                      onClick={() => openEditor(item)}
                    >
                      <span className="studio-recent-icon">
                        <Globe size={18} />
                      </span>
                      <span>
                        <b>{item.title}</b>
                        <small>
                          {item.category}
                          {item.featured ? " / Featured" : ""}
                        </small>
                      </span>
                      <Edit size={16} />
                    </button>
                  ))}
                  {!data.projects.length && (
                    <p className="studio-empty">
                      Your first initiative belongs here. Create one to share
                      your work.
                    </p>
                  )}
                </section>
                <section className="admin-card">
                  <div className="studio-card-heading">
                    <div>
                      <h2>Portfolio essentials</h2>
                      <p>Keep the details that matter up to date.</p>
                    </div>
                  </div>
                  {[
                    {
                      label: "A personal introduction",
                      complete: !!data.about,
                      tab: "profile",
                    },
                    {
                      label: "A portrait to put a face to your work",
                      complete: !!data.profileImage,
                      tab: "profile",
                    },
                    {
                      label: "Education and qualifications",
                      complete: !!data.education.length,
                      tab: "education",
                    },
                    {
                      label: "A way to get in touch",
                      complete: !!data.email,
                      tab: "profile",
                    },
                  ].map((item) => (
                    <button
                      className="studio-checklist"
                      key={item.label}
                      onClick={() => setTab(item.tab)}
                    >
                      <span className={item.complete ? "complete" : ""}>
                        {item.complete ? (
                          <Check size={14} />
                        ) : (
                          <Plus size={14} />
                        )}
                      </span>
                      {item.label}
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                  <p className="studio-updated">
                    {savedData.updatedAt
                      ? `Last published ${new Date(savedData.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Nairobi" })}`
                      : "Review your details before publishing."}
                  </p>
                </section>
              </div>
            </>
          )}
          {tab === "profile" && (
            <form className="admin-card" onSubmit={saveProfile}>
              <h2>Profile & public information</h2>
              <p className="admin-notice">
                Tell your story clearly. Update your introduction, public
                contact details and the milestones that matter.
              </p>
              <div className="admin-grid">
                {(
                  [
                    ["name", "Full name"],
                    ["role", "Professional focus"],
                    ["heroTitle", "Hero heading"],
                    ["heroAccent", "Hero second line"],
                    ["heroDescription", "Introduction"],
                    ["about", "About Eric"],
                    ["location", "Location"],
                    ["availability", "Collaboration availability"],
                    ["email", "Public contact email"],
                    ["kenyaPhone", "Public phone"],
                    ["whatsapp", "WhatsApp number"],
                    ["linkedin", "LinkedIn URL"],
                    ["instagram", "Instagram URL"],
                    ["facebook", "Facebook URL"],
                    ["x", "X / Twitter URL"],
                    ["yearsExperience", "Jasper learners (2025)"],
                    ["projectsDelivered", "Give-back pupils"],
                    ["sectorsServed", "School launch year"],
                  ] as [keyof SiteData, string][]
                ).map(([key, label], index) => (
                  <Fragment key={key}>
                    {[0, 8, 15].includes(index) && (
                      <h3 className="studio-form-section">
                        {index === 0
                          ? "Identity & introduction"
                          : index === 8
                            ? "Contact & social profiles"
                            : "Community impact"}
                      </h3>
                    )}
                    <Field
                      key={key}
                      label={label}
                      wide={key === "about" || key === "heroDescription"}
                    >
                      {key === "about" || key === "heroDescription" ? (
                        <textarea
                          value={String(data[key] || "")}
                          onChange={(e) => update(key, e.target.value)}
                          required
                        />
                      ) : (
                        <input
                          type={
                            key === "email"
                              ? "email"
                              : [
                                    "linkedin",
                                    "instagram",
                                    "facebook",
                                    "x",
                                  ].includes(key)
                                ? "url"
                                : "text"
                          }
                          value={String(data[key] || "")}
                          onChange={(e) => update(key, e.target.value)}
                          required={key === "name"}
                        />
                      )}
                    </Field>
                  </Fragment>
                ))}
                <h3 className="studio-form-section">
                  Hero accordion biography
                </h3>
                <p className="admin-notice studio-form-section">
                  Each section appears in the hero accordion. Edit the headings
                  and text below; separate paragraphs with a blank line.
                </p>
                {data.heroSections.map((section, index) => (
                  <Fragment key={index}>
                    <Field label={`Accordion ${index + 1} heading`} wide>
                      <input
                        required
                        maxLength={120}
                        value={section.title}
                        onChange={(event) =>
                          setData((current) => ({
                            ...current,
                            heroSections: current.heroSections.map(
                              (item, itemIndex) =>
                                itemIndex === index
                                  ? { ...item, title: event.target.value }
                                  : item,
                            ),
                          }))
                        }
                      />
                    </Field>
                    <Field label={`Accordion ${index + 1} text`} wide>
                      <textarea
                        required
                        maxLength={10000}
                        rows={7}
                        value={section.body}
                        onChange={(event) =>
                          setData((current) => ({
                            ...current,
                            heroSections: current.heroSections.map(
                              (item, itemIndex) =>
                                itemIndex === index
                                  ? { ...item, body: event.target.value }
                                  : item,
                            ),
                          }))
                        }
                      />
                    </Field>
                  </Fragment>
                ))}
                <h3 className="studio-form-section">Portrait & documents</h3>
                <Field label="Profile portrait" wide>
                  <input
                    type="url"
                    value={
                      data.profileImage?.startsWith("https:")
                        ? data.profileImage
                        : ""
                    }
                    placeholder="Upload a photo below, or paste its Cloudinary URL"
                    onChange={(e) => update("profileImage", e.target.value)}
                  />
                  <div className="admin-upload">
                    {data.profileImage && (
                      <Image
                        src={data.profileImage}
                        alt="Current portrait"
                        width={90}
                        height={100}
                        style={{ objectFit: "cover" }}
                        unoptimized
                      />
                    )}
                    <input
                      type="file"
                      aria-label="Upload profile portrait"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={busy}
                      onChange={(e) => upload(e.target.files?.[0], "profile")}
                    />
                  </div>
                </Field>
                <Field label="CV document (optional)" wide>
                  <input
                    value={data.cvUrl}
                    onChange={(e) => update("cvUrl", e.target.value)}
                    placeholder="Public CV URL"
                  />
                  <input
                    type="file"
                    aria-label="Upload CV PDF"
                    accept="application/pdf"
                    disabled={busy}
                    onChange={(e) => upload(e.target.files?.[0], "cv")}
                  />
                </Field>
                <Field label="Areas of focus (comma separated)" wide>
                  <input
                    value={data.skills.join(", ")}
                    onChange={(e) =>
                      setData({
                        ...data,
                        skills: e.target.value.split(",").map((x) => x.trim()),
                      })
                    }
                  />
                </Field>
              </div>
              <div className="admin-save-row">
                <span>
                  {dirty
                    ? "Your edits are ready to publish."
                    : "Your profile is up to date."}
                </span>
                <button className="button" disabled={busy || !dirty}>
                  {busy ? "Saving..." : "Save & publish profile"}
                </button>
              </div>
            </form>
          )}
          {tab === "education" && (
            <form className="admin-card" onSubmit={saveProfile}>
              <h2>Education & qualifications</h2>
              <p className="admin-notice">
                Review the researched qualifications and update them using
                Eric’s records.
              </p>
              {!data.education.length && (
                <div className="studio-empty">
                  <Card size={28} />
                  <h3>Your learning journey</h3>
                  <p>Add a qualification, institution and period to begin.</p>
                </div>
              )}
              {data.education.map((item, index) => (
                <div className="admin-card" key={index}>
                  <div className="admin-grid">
                    {(
                      [
                        "qualification",
                        "institution",
                        "period",
                        "detail",
                      ] as const
                    ).map((key) => (
                      <Field key={key} label={key} wide={key === "detail"}>
                        <input
                          value={item[key] || ""}
                          onChange={(e) =>
                            setData({
                              ...data,
                              education: data.education.map((record, i) =>
                                i === index
                                  ? { ...record, [key]: e.target.value }
                                  : record,
                              ),
                            })
                          }
                        />
                      </Field>
                    ))}
                  </div>
                  <button
                    className="admin-ghost"
                    type="button"
                    style={{ marginTop: 15 }}
                    onClick={() =>
                      setData({
                        ...data,
                        education: data.education.filter((_, i) => i !== index),
                      })
                    }
                  >
                    Remove entry
                  </button>
                </div>
              ))}
              <button
                className="admin-ghost"
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    education: [
                      ...data.education,
                      {
                        qualification: "",
                        institution: "",
                        period: "",
                        detail: "",
                      },
                    ],
                  })
                }
              >
                + Add education
              </button>
              <div className="admin-save-row">
                <button className="button" disabled={busy || !dirty}>
                  {busy ? "Saving…" : "Save & publish education"}
                </button>
              </div>
            </form>
          )}
          {tab === "projects" && (
            <>
              <div className="studio-library-heading">
                <p>
                  {data.projects.length} published initiatives. Every story has
                  a place.
                </p>
                <button
                  className="button"
                  disabled={busy}
                  onClick={() => openEditor()}
                >
                  <Plus size={17} />
                  New initiative
                </button>
              </div>
              {editorOpen && (
                <form
                  className="admin-card studio-editor"
                  onSubmit={saveProject}
                >
                  <h2>
                    {project.id
                      ? "Edit initiative"
                      : "Add a community initiative"}
                  </h2>
                  <p className="admin-notice">
                    To update the public Jasper photo, use Media library and
                    select Jasper. A website and photograph are optional. Use a
                    source story or organisation page where available.
                  </p>
                  <div className="admin-grid">
                    {(
                      [
                        ["title", "Project title"],
                        ["category", "Category"],
                        ["summary", "Short introduction"],
                        ["description", "Detailed story"],
                        ["url", "Website or source URL (optional)"],
                        ["image", "Cloudinary cover URL (optional)"],
                      ] as [keyof Project, string][]
                    ).map(([key, label]) => (
                      <Field
                        label={label}
                        key={key}
                        wide={key !== "title" && key !== "category"}
                      >
                        {key === "description" ? (
                          <textarea
                            required
                            value={project.description}
                            onChange={(e) =>
                              setProject({
                                ...project,
                                description: e.target.value,
                              })
                            }
                          />
                        ) : (
                          <input
                            value={String(project[key] || "")}
                            required={["title", "summary", "category"].includes(
                              key,
                            )}
                            type={key === "url" ? "url" : "text"}
                            onChange={(e) =>
                              setProject({ ...project, [key]: e.target.value })
                            }
                          />
                        )}
                      </Field>
                    ))}
                    <Field
                      label="Context tags (role, location, dates; comma separated)"
                      wide
                    >
                      <input
                        value={project.technologies.join(", ")}
                        onChange={(e) =>
                          setProject({
                            ...project,
                            technologies: e.target.value
                              .split(",")
                              .map((x) => x.trim()),
                          })
                        }
                      />
                    </Field>
                    <Field label="Upload a project photo" wide>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        disabled={busy}
                        onChange={(e) => upload(e.target.files?.[0], "project")}
                      />
                      {project.image && (
                        <div className="admin-cover">
                          <Image
                            src={project.image}
                            alt="Project preview"
                            fill
                            sizes="700px"
                            unoptimized
                          />
                        </div>
                      )}
                    </Field>
                    <Field label="Featured initiative">
                      <input
                        type="checkbox"
                        checked={project.featured}
                        onChange={(e) =>
                          setProject({ ...project, featured: e.target.checked })
                        }
                      />
                    </Field>
                  </div>
                  <div className="admin-save-row">
                    <button
                      type="button"
                      className="admin-ghost"
                      onClick={closeEditor}
                    >
                      Cancel
                    </button>
                    <button className="button" disabled={busy}>
                      {busy ? "Saving…" : "Publish initiative"}
                    </button>
                  </div>
                </form>
              )}
              <div className="admin-card">
                <div className="studio-card-heading">
                  <div>
                    <h2>Published initiatives</h2>
                    <p>Find, refine and celebrate your community work.</p>
                  </div>
                  <span className="studio-count">
                    {filteredProjects.length} results
                  </span>
                </div>
                <div className="studio-filters">
                  <label className="studio-search">
                    <Search size={18} />
                    <input
                      aria-label="Search initiatives"
                      placeholder="Search by title, category or story..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </label>
                  <select
                    aria-label="Filter by category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {[
                      "All",
                      ...new Set(data.projects.map((item) => item.category)),
                    ].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div className="project-admin-list">
                  {filteredProjects.map((item) => (
                    <article className="project-admin-item" key={item.id}>
                      <div className="project-admin-thumb">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt=""
                            width={64}
                            height={54}
                            unoptimized
                          />
                        ) : (
                          "EA"
                        )}
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>
                          {item.category}
                          {item.featured && (
                            <span className="studio-featured">Featured</span>
                          )}
                        </p>
                      </div>
                      <div className="admin-header-actions">
                        <button
                          className="admin-ghost"
                          disabled={busy}
                          onClick={() => {
                            openEditor(item);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="admin-ghost"
                          disabled={busy}
                          onClick={() => {
                            if (window.confirm(`Delete ${item.title}?`))
                              perform(async () => {
                                const result = await request(
                                  `/api/admin/site/${encodeURIComponent(item.id)}`,
                                  "DELETE",
                                );
                                setData((current) => ({
                                  ...current,
                                  projects: result.data.projects,
                                }));
                                if (project.id === item.id) {
                                  setProject(blank);
                                  setEditorOpen(false);
                                }
                                setNotice("Initiative removed.");
                                router.refresh();
                              });
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                  {!filteredProjects.length && (
                    <div className="studio-empty">
                      <Globe size={28} />
                      <h3>
                        {data.projects.length
                          ? "No matching initiatives"
                          : "Your next story starts here"}
                      </h3>
                      <p>
                        {data.projects.length
                          ? "Try a different search or category."
                          : "Create your first community initiative to publish it on your portfolio."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
          {tab === "inbox" && (
            <section className="admin-card">
              <div className="studio-card-heading">
                <div>
                  <h2>Contact inbox</h2>
                  <p>Conversations and opportunities from your portfolio.</p>
                </div>
                <button className="admin-ghost" disabled={busy} onClick={inbox}>
                  Refresh inbox
                </button>
              </div>
              <label className="studio-search">
                <Search size={18} />
                <input
                  aria-label="Search messages"
                  placeholder="Search by sender, subject or message..."
                  value={messageQuery}
                  onChange={(e) => setMessageQuery(e.target.value)}
                />
              </label>
              <p className="admin-notice">
                Messages submitted through your portfolio. Reply using your
                email application.
              </p>
              {busy && <p role="status">Loading your messages...</p>}
              {!filteredMessages.length && !busy && inboxLoaded && (
                <div className="studio-empty">
                  <Mail size={28} />
                  <h3>
                    {messages.length
                      ? "No matching messages"
                      : "Room for a new conversation"}
                  </h3>
                  <p>
                    {messages.length
                      ? "Try another name or search term."
                      : "Messages sent through your contact form will appear here."}
                  </p>
                </div>
              )}
              {filteredMessages.map((message) => (
                <article className="inbox-item" key={message._id}>
                  <small>
                    {new Date(message.createdAt).toLocaleString("en-GB", {
                      timeZone: "Africa/Nairobi",
                    })}{" "}
                    · {message.subject}
                  </small>
                  <h3>{message.name}</h3>
                  <a href={`mailto:${message.email}`}>{message.email} ↗</a>
                  <p>{message.message}</p>
                </article>
              ))}
            </section>
          )}
          <footer className="studio-footer">
            <span>Eric Ayamba / Content studio</span>
            <span>Built around your purpose.</span>
          </footer>
        </div>
      </div>
    </main>
  );
}
function Field({
  label,
  wide,
  children,
}: {
  label: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <fieldset className={`field ${wide ? "field-wide" : ""}`}>
      <legend>{label}</legend>
      {Children.map(children, (child) =>
        isValidElement<{ "aria-label"?: string }>(child) &&
        typeof child.type === "string" &&
        ["input", "textarea", "select"].includes(child.type)
          ? cloneElement(child, {
              "aria-label": child.props["aria-label"] || label,
            })
          : child,
      )}
    </fieldset>
  );
}

function SparkMark() {
  return (
    <span className="studio-spark" aria-hidden="true">
      {"\u2733"}
    </span>
  );
}

function Plus({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
