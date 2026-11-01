"use client";
import { useEffect, useRef, useState } from "react";
export default function ProjectControls({
  categories,
  total,
}: {
  categories: string[];
  total: number;
}) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const result = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    let visible = 0;
    document
      .querySelectorAll<HTMLElement>(".initiative[data-category]")
      .forEach((card) => {
        const match =
          (filter === "All" || card.dataset.category === filter) &&
          (card.dataset.search || "").includes(query.toLowerCase());
        card.hidden = !match;
        if (match) visible++;
      });
    const empty = document.getElementById("project-empty");
    if (empty) empty.hidden = visible !== 0;
    if (result.current) result.current.textContent = `${visible} ${visible === 1 ? "initiative" : "initiatives"}`;
  }, [filter, query]);
  return (
    <>
      <div className="project-tools">
        <div className="project-filters" aria-label="Filter projects">
          {["All", ...categories].map((category) => (
            <button
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="project-search">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            placeholder="Find an initiative"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <p ref={result} className="result-count" role="status">
        {total} {total === 1 ? "initiative" : "initiatives"}
      </p>
    </>
  );
}
