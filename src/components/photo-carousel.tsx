"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { OwnedPhoto } from "@/lib/photo-library";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from "./icons";

export default function PhotoCarousel({
  photos,
  label,
  context,
  className = "",
}: {
  photos: OwnedPhoto[];
  label: string;
  context: string;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const pointerStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const photo = photos[index] || photos[0];
  const multiple = photos.length > 1;
  const move = (direction: number) =>
    setIndex((value) => (value + direction + photos.length) % photos.length);

  useEffect(() => {
    if (viewing && !dialog.current?.open) dialog.current?.showModal();
  }, [viewing]);

  if (!photo) return null;
  return (
    <figure
      className={`photo-carousel ${className}`}
      data-photo-context={context}
      role="group"
      aria-label={label}
      aria-roledescription={multiple ? "carousel" : undefined}
      onKeyDown={(event) => {
        if (viewing || !multiple) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
        if (event.key === "Home") {
          event.preventDefault();
          setIndex(0);
        }
        if (event.key === "End") {
          event.preventDefault();
          setIndex(photos.length - 1);
        }
      }}
    >
      <button
        className="photo-carousel-frame"
        type="button"
        ref={opener}
        aria-label={`Enlarge photo: ${label}`}
        aria-haspopup="dialog"
        onPointerDown={(event) => {
          pointerStart.current = event.clientX;
          swiped.current = false;
        }}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        onPointerUp={(event) => {
          if (
            multiple &&
            pointerStart.current !== null &&
            Math.abs(event.clientX - pointerStart.current) > 45
          ) {
            swiped.current = true;
            move(event.clientX < pointerStart.current ? 1 : -1);
          }
          pointerStart.current = null;
        }}
        onClick={() => {
          if (swiped.current) {
            swiped.current = false;
            return;
          }
          setViewing(true);
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          style={
            photo.position ? { objectPosition: photo.position } : undefined
          }
          fill
          sizes="(max-width: 760px) 90vw, 45vw"
        />
        <span className="photo-enlarge" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
        {multiple && (
          <span className="photo-slide-count" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
        )}
      </button>

      <dialog
        className="photo-dialog carousel-dialog"
        ref={dialog}
        aria-label={`${label}: enlarged photo`}
        onClose={() => {
          setViewing(false);
          opener.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" && multiple) {
            event.preventDefault();
            event.stopPropagation();
            move(1);
          }
          if (event.key === "ArrowLeft" && multiple) {
            event.preventDefault();
            event.stopPropagation();
            move(-1);
          }
        }}
      >
        {viewing && (
          <div className="photo-viewer">
            <button
              className="photo-close"
              type="button"
              aria-label="Close enlarged photo"
              onClick={() => dialog.current?.close()}
            >
              <Close size={22} />
            </button>
            <div className="photo-viewer-image">
              <Image
                src={photo.src}
                alt={photo.alt}
                style={
                  photo.position
                    ? { objectPosition: photo.position }
                    : undefined
                }
                fill
                sizes="90vw"
              />
            </div>
            <div className="photo-viewer-caption" aria-live="polite">
              <p>{photo.caption}</p>
              <span>
                {index + 1} / {photos.length}
              </span>
            </div>
            {multiple && (
              <div className="photo-viewer-controls">
                <button
                  type="button"
                  aria-label="Previous enlarged photo"
                  onClick={() => move(-1)}
                >
                  <ArrowLeft size={20} />
                </button>
                <button
                  type="button"
                  aria-label="Next enlarged photo"
                  onClick={() => move(1)}
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
      <figcaption>
        <p
          className="photo-carousel-caption"
          aria-live="polite"
          aria-atomic="true"
        >
          {photo.caption}
        </p>
        {multiple && (
          <div className="photo-carousel-controls">
            <button
              type="button"
              aria-label={`Previous photo in ${label}`}
              onClick={() => move(-1)}
            >
              <ArrowLeft size={17} />
            </button>
            <div
              className="photo-carousel-dots"
              role="group"
              aria-label={`Choose a photo in ${label}`}
            >
              {photos.map((item, photoIndex) => (
                <button
                  key={item.sourceId}
                  type="button"
                  aria-label={`Photo ${photoIndex + 1} of ${photos.length} in ${label}`}
                  aria-current={index === photoIndex ? "true" : undefined}
                  onClick={() => setIndex(photoIndex)}
                >
                  <span />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={`Next photo in ${label}`}
              onClick={() => move(1)}
            >
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
