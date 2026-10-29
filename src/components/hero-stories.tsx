"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";
type Story = { id: string; title: string; summary: string; url: string };
export default function HeroStories({ stories }: { stories: Story[] }) {
  const [index, setIndex] = useState(0);
  if (!stories.length) return null;
  const story = stories[index];
  return (
    <section
      className="hero-stories"
      aria-label="Community stories"
      aria-roledescription="carousel"
    >
      <div className="stories-top">
        <span className="overline">FROM THE FIELD</span>
        <div className="story-controls">
          <button
            type="button"
            aria-label="Previous community story"
            onClick={() =>
              setIndex((index - 1 + stories.length) % stories.length)
            }
          >
            <ArrowLeft size={14} />
          </button>
          <span>
            {index + 1} / {stories.length}
          </span>
          <button
            type="button"
            aria-label="Next community story"
            onClick={() => setIndex((index + 1) % stories.length)}
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
      <a
        key={story.id}
        className="story-slide"
        href={story.url}
        target="_blank"
        rel="noreferrer"
      >
        <span aria-live="polite">
          <b>{story.title}</b>
          <small>{story.summary}</small>
        </span>
        <ArrowUpRight size={18} />
      </a>
    </section>
  );
}
