"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Project, SiteData } from "@/lib/types";
import { ArrowLeft, ArrowUpRight, Edit, LogOut, Trash, Upload } from "./icons";

const blankProject: Project = {
  id: "", title: "", summary: "", description: "", url: "", repository: "", image: "",
  category: "Web application", technologies: [], featured: true, createdAt: "",
  priority: 1100,
};

export default function AdminDashboard({ initialData }: { initialData: SiteData }) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [tab, setTab] = useState<"profile" | "projects">("profile");
  const [project, setProject] = useState<Project>(blankProject);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const skillsText = useMemo(() => data.skills.join(", "), [data.skills]);
  const educationText = useMemo(() => data.education.map((item) => [item.qualification, item.institution, item.period, item.detail || ""].join(" | ")).join("\n"), [data.education]);

  function update(field: keyof SiteData, value: string | string[]) {
    setData((current) => ({ ...current, [field]: value }));
  }

  async function saveProfile(event: FormEvent) {
    event.preventDefault(); setSaving(true); setMessage(null);
    const response = await fetch("/api/admin/site", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const result = await response.json(); setSaving(false);
    if (!response.ok) return setMessage({ type: "error", text: result.error || "Could not save profile." });
    setData(result.data); setMessage({ type: "success", text: "Portfolio details are live." }); router.refresh();
  }

  function updateProject(field: keyof Project, value: string | boolean | string[] | number) {
    setProject((current) => ({ ...current, [field]: value }));
  }

  async function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    setUploading(true); setMessage(null);
    try {
      const payload = new FormData(); payload.set("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body: payload });
      const result = await response.json();
      if (!response.ok) return setMessage({ type: "error", text: result.error || "Upload failed." });
      updateProject("image", result.url); setMessage({ type: "success", text: "Cover uploaded. Save the project to publish it." });
    } catch {
      setMessage({ type: "error", text: "The image could not be uploaded. Check your connection and try again." });
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function uploadCv(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    setUploading(true); setMessage(null);
    const payload = new FormData(); payload.set("file", file);
    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body: payload });
      const result = await response.json();
      if (!response.ok) return setMessage({ type: "error", text: result.error || "CV upload failed." });
      update("cvUrl", result.url); setMessage({ type: "success", text: "CV uploaded. Save and publish to make it public." });
    } finally { setUploading(false); event.target.value = ""; }
  }

  async function saveProject(event: FormEvent) {
    event.preventDefault(); setMessage(null);
    if (!project.image) {
      setMessage({ type: "error", text: "Add a project cover image before publishing." });
      return;
    }
    setSaving(true);
    const url = project.id ? `/api/admin/site/${encodeURIComponent(project.id)}` : "/api/admin/site";
    const response = await fetch(url, { method: project.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(project) });
    const result = await response.json(); setSaving(false);
    if (!response.ok) return setMessage({ type: "error", text: result.error || "Could not save project." });
    setData(result.data); setProject(blankProject); setMessage({ type: "success", text: project.id ? "Project updated." : "Project published." }); router.refresh();
  }

  async function removeProject(item: Project) {
    if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    const response = await fetch(`/api/admin/site/${encodeURIComponent(item.id)}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) return setMessage({ type: "error", text: result.error || "Could not delete project." });
    setData(result.data); if (project.id === item.id) setProject(blankProject); setMessage({ type: "success", text: "Project deleted." }); router.refresh();
  }

  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); router.replace("/admin/login"); router.refresh(); }

  return (
    <main className="admin-page"><div className="admin-shell">
      <header className="admin-header">
        <Link className="brand" href="/"><span className="brand-mark">{data.shortName}</span><span className="brand-copy"><b>{data.name}</b><small>Portfolio control room</small></span></Link>
        <div className="admin-header-actions"><Link className="admin-ghost" href="/"><ArrowLeft size={16}/><span>Back</span></Link><a className="admin-ghost" href="/" target="_blank" rel="noreferrer">Preview <ArrowUpRight size={16}/></a><button className="admin-ghost" onClick={logout}><LogOut size={16}/><span>Sign out</span></button></div>
      </header>
      <div className="admin-title-row"><div><h1>Content studio</h1><p>Keep your public story and selected work current.</p></div><div className="eyebrow"><span className="status-dot"/> Secure admin session</div></div>
      <div className="admin-tabs" role="tablist"><button className={`admin-tab ${tab === "profile" ? "active" : ""}`} onClick={() => setTab("profile")}>Profile & contact</button><button className={`admin-tab ${tab === "projects" ? "active" : ""}`} onClick={() => setTab("projects")}>Projects ({data.projects.length})</button></div>
      {message && <div className={message.type === "error" ? "admin-error" : "admin-success"} role="status">{message.text}</div>}

      {tab === "profile" ? <form className="admin-card" onSubmit={saveProfile}>
        <h2>Public portfolio details</h2><div className="admin-grid">
          <Field label="Full name"><input value={data.name} onChange={(e) => update("name", e.target.value)} required/></Field>
          <Field label="Professional role"><input value={data.role} onChange={(e) => update("role", e.target.value)} required/></Field>
          <Field label="Hero heading"><input value={data.heroTitle} onChange={(e) => update("heroTitle", e.target.value)} required/></Field>
          <Field label="Hero accent line"><input value={data.heroAccent} onChange={(e) => update("heroAccent", e.target.value)} required/></Field>
          <Field label="Hero introduction" wide><textarea value={data.heroDescription} onChange={(e) => update("heroDescription", e.target.value)} required/></Field>
          <Field label="About you" wide><textarea value={data.about} onChange={(e) => update("about", e.target.value)} required/></Field>
          <Field label="Public CV" wide><div className="cv-admin-row"><a href={data.cvUrl} target="_blank" rel="noreferrer">View current CV <ArrowUpRight size={15}/></a><label className="admin-ghost"><Upload size={15}/>{uploading ? "Uploading..." : "Upload new CV"}<input type="file" accept="application/pdf" onChange={uploadCv} disabled={uploading}/></label></div></Field>
          <Field label="Education (one per line: qualification | institution | period | detail)" wide><textarea value={educationText} onChange={(e) => setData((current) => ({...current, education: e.target.value.split("\n").filter(Boolean).map(line => { const [qualification="", institution="", period="", detail=""] = line.split("|").map(v=>v.trim()); return { qualification, institution, period, detail }; })}))}/></Field>
          <Field label="Availability"><input value={data.availability} onChange={(e) => update("availability", e.target.value)}/></Field>
          <Field label="Location"><input value={data.location} onChange={(e) => update("location", e.target.value)}/></Field>
          <Field label="Email"><input type="email" value={data.email} onChange={(e) => update("email", e.target.value)}/></Field>
          <Field label="WhatsApp"><input value={data.whatsapp} onChange={(e) => update("whatsapp", e.target.value)}/></Field>
          <Field label="Uganda phone 🇺🇬"><input value={data.ugandaPhone} onChange={(e) => update("ugandaPhone", e.target.value)}/></Field>
          <Field label="Kenya phone 🇰🇪"><input value={data.kenyaPhone} onChange={(e) => update("kenyaPhone", e.target.value)}/></Field>
          <Field label="LinkedIn URL"><input type="url" value={data.linkedin} onChange={(e) => update("linkedin", e.target.value)}/></Field>
          <Field label="X / Twitter URL"><input type="url" value={data.x} onChange={(e) => update("x", e.target.value)}/></Field>
          <Field label="Years experience"><input value={data.yearsExperience} onChange={(e) => update("yearsExperience", e.target.value)}/></Field>
          <Field label="Projects delivered"><input value={data.projectsDelivered} onChange={(e) => update("projectsDelivered", e.target.value)}/></Field>
          <Field label="Sectors served"><input value={data.sectorsServed} onChange={(e) => update("sectorsServed", e.target.value)}/></Field>
          <Field label="Skills (comma separated)" wide><input value={skillsText} onChange={(e) => update("skills", e.target.value.split(",").map((v) => v.trim()).filter(Boolean))}/></Field>
        </div><div className="admin-save-row"><button className="button" disabled={saving}>{saving ? "Saving…" : "Save & publish"}</button></div>
      </form> : <>
        <form className="admin-card" onSubmit={saveProject}><h2>{project.id ? `Edit ${project.title}` : "Publish a project"}</h2><div className="admin-grid">
          <div className="project-form-step field-wide"><span>01</span><div><b>Add the live project link</b><small>The complete card will open this address.</small></div></div>
          <Field label="Live project URL" wide><input type="url" placeholder="https://your-project.com" value={project.url} onChange={(e) => updateProject("url", e.target.value)} required/></Field>

          <div className="project-form-step field-wide"><span>02</span><div><b>Add a project cover</b><small>Upload a clear screenshot or contextual image. Favicons are not used.</small></div></div>
          <Field label="Project cover image" wide>
            {!project.url ? <div className="project-upload-locked"><Upload/><span>Enter the live project URL first. The image uploader will appear here.</span></div> : project.image ? <div className="project-cover-preview"><Image src={project.image} alt="Project cover preview" fill sizes="800px"/><div className="project-cover-actions"><label className="admin-ghost"><Upload size={16}/>{uploading ? "Uploading..." : "Replace image"}<input type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={uploadImage} disabled={uploading}/></label><button type="button" className="admin-ghost danger-button" onClick={() => updateProject("image", "")}><Trash size={16}/>Remove</button></div></div> : <label className="upload-control project-upload-empty"><Upload/>{uploading ? "Uploading securely to Cloudinary..." : "Upload project cover"}<small>PNG, JPG, WebP or AVIF. Maximum 8 MB.</small><input type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={uploadImage} disabled={uploading}/></label>}
            <p className="image-style-note">Automatic smart crop, optimization, and portfolio color grading are applied to every uploaded cover.</p>
          </Field>

          <div className="project-form-step field-wide"><span>03</span><div><b>Describe the work</b><small>Keep the title and summary clear and concise.</small></div></div>
          <Field label="Project title"><input value={project.title} onChange={(e) => updateProject("title", e.target.value)} required/></Field>
          <Field label="Category"><input value={project.category} onChange={(e) => updateProject("category", e.target.value)} required/></Field>
          <Field label="Display priority"><input type="number" min="0" max="999" value={project.priority || 0} onChange={(e) => updateProject("priority", Number(e.target.value))}/></Field>
          <Field label="Source/repository URL (optional)" wide><input type="url" placeholder="https://github.com/username/project" value={project.repository || ""} onChange={(e) => updateProject("repository", e.target.value)}/></Field>
          <Field label="One-line summary" wide><input value={project.summary} onChange={(e) => updateProject("summary", e.target.value)} required/></Field>
          <Field label="Project description" wide><textarea value={project.description} onChange={(e) => updateProject("description", e.target.value)} required/></Field>
          <Field label="Technologies (comma separated)" wide><input value={project.technologies.join(", ")} onChange={(e) => updateProject("technologies", e.target.value.split(",").map((v) => v.trim()).filter(Boolean))}/></Field>
        </div><div className="admin-save-row">{project.id && <button type="button" className="admin-ghost" onClick={() => setProject(blankProject)}>Cancel editing</button>}<button className="button" disabled={saving || uploading}>{saving ? "Saving..." : project.id ? "Update project" : "Publish project"}</button></div></form>
        <div className="admin-card"><h2>Published projects</h2>{data.projects.length ? <div className="project-admin-list">{data.projects.map((item) => { const preview = item.image || ""; return <article className="project-admin-item" key={item.id}><div className="project-admin-thumb">{preview ? <Image src={preview} alt="" width={64} height={54}/> : item.title.slice(0,2).toUpperCase()}</div><div><h3>{item.title}</h3><p>{item.category} / {item.technologies.join(" / ")}</p></div><div className="project-admin-actions"><button aria-label={`Edit ${item.title}`} onClick={() => { setProject(item); window.scrollTo({ top: 0, behavior: "smooth" }); }}><Edit size={16}/></button><button className="danger-button" aria-label={`Delete ${item.title}`} onClick={() => removeProject(item)}><Trash size={16}/></button></div></article>})}</div> : <div className="empty-state">No projects yet. Publish your first one above.</div>}</div>
      </>}
    </div></main>
  );
}

function Field({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return <div className={`field ${wide ? "field-wide" : ""}`}><label>{label}</label>{children}</div>;
}
