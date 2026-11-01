"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { mediaSlots, resolveMedia } from "@/lib/site-media";
import { photoLibrary } from "@/lib/photo-library";
import { validProfile } from "@/lib/validation";
import type { MediaAsset, MediaOverrides } from "@/lib/types";
import { Search, Upload, RotateCcw, Check } from "./icons";
const library = Array.from(
  new Map(
    Object.values(photoLibrary)
      .flat()
      .map((photo) => [photo.src, photo]),
  ).values(),
);
export default function AdminMediaLibrary({
  initialMedia,
  busy,
  onDirtyChange,
  onBusyChange,
  onPublish,
}: {
  initialMedia: MediaOverrides;
  busy: boolean;
  onDirtyChange: (dirty: boolean) => void;
  onBusyChange: (busy: boolean) => void;
  onPublish: (media: MediaOverrides) => Promise<void>;
}) {
  const [draft, setDraft] = useState(initialMedia);
  const [saved, setSaved] = useState(initialMedia);
  const [selected, setSelected] = useState(mediaSlots[0].key);
  const [group, setGroup] = useState("All sections");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const slot = mediaSlots.find((item) => item.key === selected)!;
  const asset = resolveMedia(draft, selected);
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const matches = mediaSlots.filter(
    (item) =>
      (group === "All sections" || item.group === group) &&
      `${item.label} ${item.group}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);
  function update(values: Partial<MediaAsset>) {
    setError("");
    setDraft((current) => ({
      ...current,
      [selected]: { ...resolveMedia(current, selected), ...values },
    }));
  }
  async function upload(file: File | undefined) {
    if (!file) return;
    if (
      !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
        file.type,
      ) ||
      file.size > 8 * 1024 * 1024
    ) {
      setError("Choose a JPG, PNG, WebP or AVIF image smaller than 8 MB.");
      return;
    }
    setError("");
    setUploading(true);
    onBusyChange(true);
    try {
      const payload = new FormData();
      payload.set("file", file);
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: payload,
      });
      const result = await response.json();
      if (!response.ok)
        throw Error(result.error || "Upload failed. Please try again.");
      update({ src: result.url });
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Upload failed. Please try again.",
      );
    } finally {
      setUploading(false);
      onBusyChange(false);
    }
  }
  async function publish() {
    const problem = validProfile({ media: draft });
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    try {
      await onPublish(draft);
      setSaved(draft);
    } catch {
      /* Parent retains and announces the save error. */
    }
  }
  return (
    <section className="studio-media" aria-labelledby="media-library-title">
      <div className="admin-card">
        <div className="studio-card-heading">
          <div>
            <h2 id="media-library-title">Site-wide media library</h2>
            <p>
              Replace photographs and logos in the places where they belong.
            </p>
          </div>
          <span className="studio-count">{mediaSlots.length} placements</span>
        </div>
        <p className="admin-notice">
          Choose a section, review its context, then upload a photo or select
          one from Eric&apos;s collection. Changes remain a draft until you publish.
        </p>
        <div className="studio-filters">
          <label className="studio-search">
            <Search size={17} />
            <input
              aria-label="Search media placements"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search photos, logos or sections..."
            />
          </label>
          <select
            aria-label="Filter media by section"
            value={group}
            onChange={(e) => setGroup(e.target.value)}
          >
            {[
              "All sections",
              ...new Set(mediaSlots.map((item) => item.group)),
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="media-workspace">
          <nav className="media-placement-list" aria-label="Image placements">
            {matches.map((item) => (
              <button
                type="button"
                key={item.key}
                aria-pressed={selected === item.key}
                onClick={() => {
                  setSelected(item.key);
                  setError("");
                }}
              >
                <small>{item.group}</small>
                <b>{item.label}</b>
                {draft[item.key] && (
                  <span>
                    <Check size={11} />
                    Customized
                  </span>
                )}
              </button>
            ))}
            {!matches.length && (
              <p className="studio-empty">
                No matching placements. Try another section or search.
              </p>
            )}
          </nav>
          <div className="media-placement-editor">
            <div className="media-editor-heading">
              <span className="studio-eyebrow">{slot.group}</span>
              <h3>{slot.label}</h3>
              <p>{slot.purpose}</p>
            </div>
            <div
              className="media-preview"
              data-logo={selected.startsWith("logo.")}
            >
              {asset.src ? (
                <Image
                  src={asset.src}
                  alt={asset.alt || "Image preview"}
                  width={600}
                  height={420}
                  unoptimized
                  onError={() =>
                    setError(
                      "This image could not be previewed. Check the URL or upload another image.",
                    )
                  }
                />
              ) : (
                <span>Upload the official logo to replace the monogram.</span>
              )}
            </div>
            <fieldset disabled={busy} className="media-fields">
              <label>
                Image URL
                <input
                  aria-label="Placement image URL"
                  value={asset.src}
                  onChange={(e) => update({ src: e.target.value })}
                  placeholder="Upload an image or paste its Cloudinary URL"
                />
              </label>
              <label className="media-upload-control">
                <Upload size={17} />
                {uploading ? "Uploading image..." : "Upload a replacement"}
                <input
                  type="file"
                  aria-label="Upload placement image"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  onChange={(e) => {
                    upload(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
              {!selected.startsWith("logo.") && (
                <label>
                  Use Eric&apos;s photo collection
                  <select
                    aria-label="Choose an existing photo"
                    value=""
                    onChange={(e) => {
                      const photo = library.find(
                        (item) => item.src === e.target.value,
                      );
                      if (photo)
                        update({
                          src: photo.src,
                          alt: photo.alt,
                          caption: photo.caption,
                        });
                    }}
                  >
                    <option value="">Choose a context-appropriate photo</option>
                    {library.map((photo) => (
                      <option key={photo.src} value={photo.src}>
                        {photo.alt}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                Alternative text
                <input
                  aria-label="Placement alternative text"
                  maxLength={250}
                  value={asset.alt}
                  onChange={(e) => update({ alt: e.target.value })}
                />
                <small>
                  Describe the people, setting or organization shown.
                </small>
              </label>
              <label>
                Caption
                <textarea
                  aria-label="Placement caption"
                  maxLength={600}
                  value={asset.caption}
                  onChange={(e) => update({ caption: e.target.value })}
                />
              </label>
              <label>
                Image focus
                <select
                  aria-label="Placement image focus"
                  value={asset.position || ""}
                  onChange={(e) =>
                    update({ position: e.target.value || undefined })
                  }
                >
                  <option value="">Use the section&apos;s default crop</option>
                  <option value="center">Center</option>
                  <option value="top">Top</option>
                  <option value="50% 25%">Portrait / upper quarter</option>
                  <option value="50% 8%">
                    Graduation portrait / upper edge
                  </option>
                  <option value="bottom">Bottom</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
              </label>
              <button
                type="button"
                className="admin-ghost"
                disabled={!draft[selected]}
                onClick={() => {
                  setDraft((current) => {
                    const next = { ...current };
                    delete next[selected];
                    return next;
                  });
                  setError("");
                }}
              >
                <RotateCcw size={15} />
                Restore this placement&apos;s default
              </button>
            </fieldset>
          </div>
        </div>
        {error && (
          <div className="admin-error" role="alert">
            {error}
          </div>
        )}
        <div className="admin-save-row">
          <span>
            {dirty
              ? "Photo and logo changes are not published yet."
              : "Your published media is up to date."}
          </span>
          <button
            className="button"
            type="button"
            disabled={busy || !dirty}
            onClick={publish}
          >
            {busy ? "Working..." : "Publish media changes"}
          </button>
        </div>
      </div>
    </section>
  );
}
