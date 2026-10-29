"use client";
import {
  Children,
  cloneElement,
  isValidElement,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { SiteData, Project } from "@/lib/types";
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
  const [data, setData] = useState(initialData);
  const [tab, setTab] = useState("profile");
  const [project, setProject] = useState<Project>(blank);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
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
      setNotice("Profile saved. Your changes are live.");
      router.refresh();
    });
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
      setData(result.data);
      setProject(blank);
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
    });
  }
  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-header">
          <Link href="/" className="brand">
            <span className="brand-mark">EA</span>
            <span className="brand-copy">
              <b>Eric Ayamba</b>
              <small>Private content studio</small>
            </span>
          </Link>
          <div className="admin-header-actions">
            <Link className="admin-ghost" href="/">
              View portfolio ↗
            </Link>
            <button
              className="admin-ghost"
              disabled={busy}
              onClick={() =>
                perform(async () => {
                  await request("/api/auth/logout", "POST");
                  window.location.assign("/admin/login");
                })
              }
            >
              Sign out
            </button>
          </div>
        </header>
        <div className="admin-title-row">
          <div>
            <h1>Your story, thoughtfully told.</h1>
            <p>
              Manage your profile, education, community projects and enquiries.
            </p>
          </div>
        </div>
        <div className="admin-tabs" aria-label="Studio sections">
          {["profile", "projects", "inbox"].map((item) => (
            <button
              className={`admin-tab ${tab === item ? "active" : ""}`}
              key={item}
              disabled={busy}
              aria-pressed={tab === item}
              onClick={() => (item === "inbox" ? inbox() : setTab(item))}
            >
              {item === "profile"
                ? "Profile & education"
                : item === "projects"
                  ? `Projects (${data.projects.length})`
                  : "Contact inbox"}
            </button>
          ))}
        </div>
        {notice && (
          <div
            className={failed ? "admin-error" : "admin-success"}
            role={failed ? "alert" : "status"}
          >
            {notice}
          </div>
        )}
        {tab === "profile" && (
          <form className="admin-card" onSubmit={saveProfile}>
            <h2>Profile & public information</h2>
            <p className="admin-notice">
              Leave unconfirmed contact details blank. Never publish passwords
              or private account information here.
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
              ).map(([key, label]) => (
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
                          : ["linkedin", "instagram", "facebook", "x"].includes(
                                key,
                              )
                            ? "url"
                            : "text"
                      }
                      value={String(data[key] || "")}
                      onChange={(e) => update(key, e.target.value)}
                      required={key === "name"}
                    />
                  )}
                </Field>
              ))}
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
            <h2 style={{ marginTop: 40 }}>Education</h2>
            <p className="admin-notice">
              Review the researched qualifications and update them using Eric’s
              records.
            </p>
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
              <button className="button" disabled={busy}>
                {busy ? "Saving…" : "Save & publish profile"}
              </button>
            </div>
          </form>
        )}
        {tab === "projects" && (
          <>
            <form className="admin-card" onSubmit={saveProject}>
              <h2>
                {project.id ? "Edit initiative" : "Add a community initiative"}
              </h2>
              <p className="admin-notice">
                A website and photograph are optional. Use a source story or
                organisation page where available.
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
                {project.id && (
                  <button
                    type="button"
                    className="admin-ghost"
                    onClick={() => setProject(blank)}
                  >
                    Cancel
                  </button>
                )}
                <button className="button" disabled={busy}>
                  {busy ? "Saving…" : "Publish initiative"}
                </button>
              </div>
            </form>
            <div className="admin-card">
              <h2>Published initiatives</h2>
              <div className="project-admin-list">
                {data.projects.map((item) => (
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
                      <p>{item.category}</p>
                    </div>
                    <div className="admin-header-actions">
                      <button
                        className="admin-ghost"
                        disabled={busy}
                        onClick={() => {
                          setProject(item);
                          window.scrollTo({ top: 0, behavior: "smooth" });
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
                              setData(result.data);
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
              </div>
            </div>
          </>
        )}
        {tab === "inbox" && (
          <section className="admin-card">
            <h2>Contact inbox</h2>
            <p className="admin-notice">
              Messages submitted through your portfolio. Reply using your email
              application.
            </p>
            {!messages.length && !busy && <p>No enquiries yet.</p>}
            {messages.map((message) => (
              <article className="inbox-item" key={message._id}>
                <small>
                  {new Date(message.createdAt).toLocaleString()} ·{" "}
                  {message.subject}
                </small>
                <h3>{message.name}</h3>
                <a href={`mailto:${message.email}`}>{message.email} ↗</a>
                <p>{message.message}</p>
              </article>
            ))}
          </section>
        )}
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
