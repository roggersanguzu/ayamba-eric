"use client";
import { useEffect } from "react";
export default function ScrollReveals() {
  useEffect(() => {
    const openCard = (event: MouseEvent) => {
      const target = event.target;
      if (
        !(target instanceof Element) ||
        target.closest("a,button,summary,input,select,textarea,details") ||
        window.getSelection()?.toString()
      )
        return;
      const card = target.closest(".initiative");
      const details = card?.querySelector("details");
      if (details) details.open = !details.open;
    };
    document.addEventListener("click", openCard);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return () => document.removeEventListener("click", openCard);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          } else if (entry.boundingClientRect.top > innerHeight) {
            entry.target.classList.add("scroll-reveal");
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );
    document
      .querySelectorAll<HTMLElement>(
        ".about-layout > div, .impact-grid > *, .work-entry, .work-highlights > article, .initiative, .education-timeline article, .journal-grid > a, .contact-layout > *",
      )
      .forEach((node, index) => {
        node.style.setProperty(
          "--reveal-delay",
          Math.min((index % 3) * 70, 140) + "ms",
        );
        observer.observe(node);
      });
    return () => {
      observer.disconnect();
      document.removeEventListener("click", openCard);
    };
  }, []);
  return null;
}
