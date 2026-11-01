"use client";
import Image from "next/image";
import { useContextPhotos } from "./site-media-provider";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";

const sceneDetails = [
  {
    src: "/images/journey/eric-img_0683-1DKZ2n.webp",
    alt: "Eric Ayamba in graduation robes holding his Top Student in Finance award",
    label: "A milestone. A shared possibility.",
    caption: "USIU-Africa / Graduation & recognition",
  },
  {
    src: "/images/journey/professional-milestone.webp",
    alt: "Eric receiving recognition at a USIU-Africa event",
    label: "Recognition rooted in purpose.",
    caption: "Learning, leadership and service",
  },
  {
    src: "/images/journey/award-celebration.webp",
    alt: "Eric celebrating an award alongside a fellow recipient",
    label: "Progress is something we share.",
    caption: "People who make the journey matter",
  },
];
export default function HeroLanding({
  name,
  learners,
}: {
  name: string;
  learners: string;
}) {
  const photos = useContextPhotos("hero");
  const scenes = sceneDetails.map((scene, index) => ({
    ...scene,
    ...photos[index],
  }));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion:reduce)");
    const update = () =>
      setReduced(
        media.matches ||
          document.documentElement.dataset.accessMotion === "true",
      );
    const visibility = () => setVisible(!document.hidden);
    update();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-access-motion"],
    });
    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (paused || reduced || interacting || !visible) return;
    const timer = setTimeout(
      () => setIndex((value) => (value + 1) % scenes.length),
      8000,
    );
    return () => clearTimeout(timer);
  }, [index, paused, reduced, interacting, visible, scenes.length]);
  function move(direction: number) {
    setIndex((value) => (value + direction + scenes.length) % scenes.length);
  }
  return (
    <section
      className={`hero-landing ${paused || reduced || interacting ? "motion-paused" : ""}`}
      id="home"
      aria-label="Introduction to Eric Ayamba"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteracting(false);
      }}
    >
      <div
        className="hero-scenes"
        aria-label="Eric's milestones"
        aria-roledescription="carousel"
      >
        {scenes.map((scene, i) => (
          <div
            key={scene.src}
            className={`hero-scene ${i === index ? "is-current" : ""}`}
            aria-hidden={i !== index}
          >
            <Image
              src={scene.src}
              alt={scene.alt}
              fill
              priority={i === 0}
              sizes="(max-width:760px) 100vw, 75vw"
              quality={85}
              className="hero-background-image"
              style={
                scene.position ? { objectPosition: scene.position } : undefined
              }
            />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-landing-inner section-shell">
        <div className="hero-editorial-copy">
          <p className="hero-kicker">
            <span />
            DEVELOPMENT. POLICY. PEOPLE.
          </p>
          <p className="hero-hello">
            Rooted in Nyairongo. Connected to the world.
          </p>
          <h1>
            {name}
            <span>Purpose in motion.</span>
          </h1>
          <p className="hero-landing-description">
            Development professional, emerging policy analyst and education
            entrepreneur. Building opportunities that begin with people and grow
            with communities.
          </p>
          <div className="hero-landing-actions">
            <a className="button" href="#projects">
              Discover Jasper <ArrowUpRight size={17} />
            </a>
            <a className="hero-story-link" href="#about">
              My story <ArrowRight size={17} />
            </a>
          </div>
          <div className="hero-credentials" id="home-credentials">
            <span>
              <b>{learners || "500+"}</b>Learners at Jasper
              <small>Community-led education</small>
            </span>
            <span>
              <b>
                3.924<span>/4.00</span>
              </b>
              Undergraduate CGPA<small>Summa Cum Laude</small>
            </span>
            <span>
              <b>2×</b>Mastercard Foundation<small>Scholar</small>
            </span>
          </div>
        </div>
        <div className="hero-scene-card">
          <span className="hero-scene-eyebrow">THE JOURNEY / 0{index + 1}</span>
          <p>{scenes[index].label}</p>
          <small>{scenes[index].caption}</small>
          <div className="hero-scene-controls">
            <button
              type="button"
              aria-label="Previous hero photo"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={17} />
            </button>
            <div className="hero-scene-dots" aria-label="Choose hero photo">
              {scenes.map((scene, i) => (
                <button
                  key={scene.src}
                  type="button"
                  aria-label={`Show hero photo ${i + 1}`}
                  aria-current={index === i ? "true" : undefined}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next hero photo"
              onClick={() => move(1)}
            >
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              aria-label={
                paused ? "Play hero slideshow" : "Pause hero slideshow"
              }
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="m6 3 11 7-11 7z" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5 3h3v14H5zM12 3h3v14h-3z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
