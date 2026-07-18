"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "./icons";

export default function ThemeToggle({ className = "icon-button" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setDark(root.dataset.theme === "dark");
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("portfolio-theme-change", syncTheme);
    window.addEventListener("storage", syncTheme);

    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio-theme-change", syncTheme);
      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    setDark(next === "dark");
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }

  return <button className={className} type="button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title={`Switch to ${dark ? "light" : "dark"} theme`} aria-pressed={dark}>{dark ? <Sun/> : <Moon/>}</button>;
}
