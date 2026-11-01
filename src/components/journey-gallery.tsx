"use client";

import Image from "next/image";
import { useContextPhotos } from "./site-media-provider";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Close } from "./icons";

export default function JourneyGallery() {
  const photos = useContextPhotos("gallery").map((photo, index) => ({
    ...photo,
    title: photo.caption,
    category: ["Community", "Community", "Gatherings", "Gatherings"][index],
  }));
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const visible = photos.filter(
    (photo) => category === "All" || photo.category === category,
  );
  const current = visible[index] || visible[0];
  const move = (direction: number) =>
    setIndex((value) => (value + direction + visible.length) % visible.length);
  return (
    <section
      className="journey-gallery section-shell"
      id="gallery"
      data-photo-context="gallery"
      aria-labelledby="gallery-heading"
    >
      <div className="section-label">
        <span>IN THE FIELD / A PHOTO JOURNAL</span>
        <span>PEOPLE & SHARED MOMENTS</span>
      </div>
      <div className="section-heading">
        <h2 id="gallery-heading">
          A journey made
          <br />
          <em>of human connections.</em>
        </h2>
        <p>
          Beyond the roles and milestones, the people and moments that make the
          journey meaningful.
        </p>
      </div>
      <div className="gallery-filters" role="group" aria-label="Filter photos">
        {["All", "Community", "Gatherings"].map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={category === filter}
            onClick={() => {
              setCategory(filter);
              setIndex(0);
            }}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="journey-photo-grid">
        {visible.map((photo, photoIndex) => (
          <button
            className="journey-photo"
            type="button"
            key={photo.sourceId}
            aria-label={`Enlarge photo: ${photo.title}`}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setIndex(photoIndex);
              dialog.current?.showModal();
            }}
          >
            <div className="journey-photo-image">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 600px) 90vw, (max-width: 980px) 45vw, 33vw"
              />
            </div>
            <span className="journey-photo-caption">
              <small>{photo.category}</small>
              <b>{photo.title}</b>
              <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>
      <p className="source-note">
        Moments from Eric’s personal photo collection.
      </p>
      <dialog
        className="photo-dialog"
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => opener.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="photo-viewer">
          <button
            className="photo-close"
            type="button"
            aria-label="Close photo viewer"
            onClick={() => dialog.current?.close()}
          >
            <Close size={22} />
          </button>
          <div className="photo-viewer-image">
            <Image src={current.src} alt={current.alt} fill sizes="90vw" />
          </div>
          <div className="photo-viewer-caption" aria-live="polite">
            <p>{current.title}</p>
            <span>
              {index + 1} / {visible.length}
            </span>
          </div>
          <div className="photo-viewer-controls">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => move(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
