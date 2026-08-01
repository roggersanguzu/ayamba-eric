"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "./theme-toggle";

export default function InteractionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType === "touch") return;
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
      document.documentElement.style.setProperty("--pointer-rx", `${(event.clientX / window.innerWidth - .5) * 2}`);
      document.documentElement.style.setProperty("--pointer-ry", `${(event.clientY / window.innerHeight - .5) * 2}`);
    };
    const press = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      const control = target.closest<HTMLElement>("a,button,summary,label[for],input[type='file']");
      if (!control || control.matches(":disabled")) return;
      control.classList.add("interaction-pressed");
      window.setTimeout(() => control.classList.remove("interaction-pressed"), 180);
      if (reduced.matches || event.pointerType === "touch") return;
      const spark = document.createElement("i");
      spark.className = "interaction-spark";
      spark.style.left = `${event.clientX}px`;
      spark.style.top = `${event.clientY}px`;
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 520);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerdown", press); };
  }, []);

  const isAdmin = pathname.startsWith("/admin");
  const isCapability = pathname.startsWith("/services/");
  return <>
    {!isAdmin && !isCapability && <div className="ambient-light-field" aria-hidden="true"><i/><i/><i/></div>}
    {!isAdmin && isCapability && <ThemeToggle className="route-theme-toggle"/>}
  </>;
}
