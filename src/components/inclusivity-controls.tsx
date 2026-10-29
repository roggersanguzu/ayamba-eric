"use client";
import { useEffect, useRef, useState } from "react";
import { Accessibility, Close } from "./icons";
const initial = { large: false, motion: false, contrast: false, links: false };
type Settings = typeof initial;
function apply(settings: Settings) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(settings))
    root.setAttribute(`data-access-${key}`, String(value));
  try {
    localStorage.setItem("portfolio-accessibility", JSON.stringify(settings));
  } catch {}
}
export default function InclusivityControls() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [settings, setSettings] = useState(initial);
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("portfolio-accessibility") || "{}",
      );
      const next = {
        ...initial,
        ...Object.fromEntries(
          Object.keys(initial).map((key) => [key, saved[key] === true]),
        ),
      };
      setSettings(next);
      apply(next);
    } catch {}
  }, []);
  function toggle(key: keyof Settings) {
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    apply(next);
  }
  return (
    <>
      <button
        className="nav-icon inclusivity-toggle"
        type="button"
        aria-label="Open inclusivity controls"
        onClick={() => dialog.current?.showModal()}
      >
        <Accessibility size={19} />
      </button>
      <dialog
        ref={dialog}
        className="inclusivity-dialog"
        aria-labelledby="inclusivity-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="dialog-top">
          <span className="overline">MAKE YOURSELF AT HOME</span>
          <button
            className="nav-icon"
            type="button"
            aria-label="Close inclusivity controls"
            onClick={() => dialog.current?.close()}
          >
            <Close size={18} />
          </button>
        </div>
        <h2 id="inclusivity-title">A space for everyone.</h2>
        <p>Adjust the experience to suit how you read and explore.</p>
        <div className="inclusivity-options">
          {(
            [
              [
                "large",
                "Larger reading text",
                "Give paragraphs and stories more breathing room.",
              ],
              [
                "motion",
                "Reduce motion",
                "Turn off decorative animation and smooth scrolling.",
              ],
              [
                "contrast",
                "Higher contrast",
                "Make text and boundaries more distinct.",
              ],
              ["links", "Underline links", "Make links easier to identify."],
            ] as const
          ).map(([key, label, description]) => (
            <button
              key={key}
              type="button"
              aria-pressed={settings[key]}
              onClick={() => toggle(key)}
            >
              <span>
                <b>{label}</b>
                <small>{description}</small>
              </span>
              <span className="setting-switch" aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          className="text-link"
          type="button"
          onClick={() => {
            setSettings(initial);
            apply(initial);
          }}
        >
          Reset reading preferences
        </button>
      </dialog>
    </>
  );
}
