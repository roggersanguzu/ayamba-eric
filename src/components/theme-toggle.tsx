"use client";
import { useSyncExternalStore } from "react";
import { Sun, Moon } from "./icons";
function subscribe(callback: () => void) {
  window.addEventListener("portfolio-theme", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-theme", callback);
    window.removeEventListener("storage", callback);
  };
}
function snapshot() {
  return document.documentElement.dataset.theme || "light";
}
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, snapshot, () => "light");
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
    window.dispatchEvent(new Event("portfolio-theme"));
  }
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
