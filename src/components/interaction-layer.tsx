"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX } from "./icons";
import ThemeToggle from "./theme-toggle";

type AudioWindow = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };

export default function InteractionLayer() {
  const pathname = usePathname();
  const [sound, setSound] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("portfolio-sound");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored === "off") setSound(false);
  }, []);

  function tone(frequency = 420) {
    try {
      const AudioConstructor = window.AudioContext || (window as AudioWindow).webkitAudioContext;
      if (!AudioConstructor) return;
      const context = audioRef.current || new AudioConstructor();
      audioRef.current = context;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.22, context.currentTime + .055);
      gain.gain.setValueAtTime(.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(.022, context.currentTime + .008);
      gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .075);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + .08);
    } catch { /* Audio feedback is optional. */ }
  }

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
      if (sound) tone(control.matches("a") ? 455 : 390);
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
  }, [sound]);

  function toggleSound() {
    const next = !sound;
    setSound(next);
    localStorage.setItem("portfolio-sound", next ? "on" : "off");
    if (next) window.setTimeout(() => tone(520), 0);
  }

  const isAdmin = pathname.startsWith("/admin");
  const isCapability = pathname.startsWith("/services/");
  return <>
    {!isAdmin && !isCapability && <div className="ambient-light-field" aria-hidden="true"><i/><i/><i/></div>}
    {!isAdmin && !isCapability && <button className={`sound-toggle ${sound ? "is-on" : ""}`} onClick={toggleSound} aria-label={sound ? "Mute interface sounds" : "Enable interface sounds"} aria-pressed={sound} title={sound ? "Interface sounds on" : "Interface sounds off"}>{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}<span>{sound ? "Sound on" : "Sound off"}</span></button>}
    {!isAdmin && isCapability && <ThemeToggle className="route-theme-toggle"/>}
  </>;
}
