"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "./icons";

type AudioWindow = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };

const originalSequence = [
  261.63, 329.63, 392, 329.63, 293.66, 392, 493.88, 392,
  220, 261.63, 329.63, 261.63, 174.61, 220, 261.63, 329.63,
  261.63, 329.63, 440, 392, 293.66, 349.23, 440, 349.23,
  196, 246.94, 293.66, 246.94, 196, 293.66, 392, 293.66,
];

export default function BackgroundMusic({ trackUrl }: { trackUrl?: string }) {
  const [playing, setPlaying] = useState(true);
  const [started, setStarted] = useState(false);
  const desiredRef = useRef(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextNoteRef = useRef(0);
  const stepRef = useRef(0);

  const stopSynth = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    const context = contextRef.current;
    const master = masterRef.current;
    if (context && master) {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(.0001, context.currentTime, .035);
    }
    setStarted(false);
  }, []);

  const beginSynth = useCallback(async () => {
    if (timerRef.current !== null || !desiredRef.current) return;
    const AudioConstructor = window.AudioContext || (window as AudioWindow).webkitAudioContext;
    if (!AudioConstructor) return;
    const context = contextRef.current || new AudioConstructor();
    contextRef.current = context;
    if (context.state === "suspended") await context.resume();

    let master = masterRef.current;
    if (!master) {
      master = context.createGain();
      master.gain.value = .0001;
      master.connect(context.destination);
      masterRef.current = master;
    }
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(.34, context.currentTime, .08);
    nextNoteRef.current = context.currentTime + .05;

    const schedule = () => {
      if (!desiredRef.current || !master) return;
      while (nextNoteRef.current < context.currentTime + .35) {
        const step = stepRef.current % originalSequence.length;
        const when = nextNoteRef.current;
        const frequency = originalSequence[step];
        const voice = context.createOscillator();
        const envelope = context.createGain();
        const warmth = context.createBiquadFilter();
        voice.type = "triangle";
        voice.frequency.setValueAtTime(frequency, when);
        warmth.type = "lowpass";
        warmth.frequency.value = 1650;
        envelope.gain.setValueAtTime(.0001, when);
        envelope.gain.exponentialRampToValueAtTime(.055, when + .018);
        envelope.gain.exponentialRampToValueAtTime(.0001, when + .31);
        voice.connect(warmth).connect(envelope).connect(master);
        voice.start(when);
        voice.stop(when + .34);

        if (step % 4 === 0) {
          const bass = context.createOscillator();
          const bassGain = context.createGain();
          bass.type = "sine";
          bass.frequency.setValueAtTime(frequency / 2, when);
          bassGain.gain.setValueAtTime(.0001, when);
          bassGain.gain.exponentialRampToValueAtTime(.032, when + .025);
          bassGain.gain.exponentialRampToValueAtTime(.0001, when + .58);
          bass.connect(bassGain).connect(master);
          bass.start(when);
          bass.stop(when + .62);
        }
        stepRef.current += 1;
        nextNoteRef.current += .42;
      }
    };
    schedule();
    timerRef.current = window.setInterval(schedule, 120);
    setStarted(true);
  }, []);

  const begin = useCallback(async () => {
    if (!desiredRef.current) return;
    if (trackUrl) {
      if (!audioRef.current) {
        const audio = new Audio(trackUrl);
        audio.loop = true;
        audio.volume = .24;
        audio.preload = "auto";
        audioRef.current = audio;
      }
      try {
        await audioRef.current.play();
        setStarted(true);
        return;
      } catch { return; }
    }
    await beginSynth();
  }, [beginSynth, trackUrl]);

  useEffect(() => {
    const stored = localStorage.getItem("portfolio-music");
    if (stored === "paused") {
      desiredRef.current = false;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false);
      return;
    }
    void begin();
    const unlock = () => { if (desiredRef.current) void begin(); };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      audioRef.current?.pause();
    };
  }, [begin]);

  function toggle() {
    if (playing) {
      desiredRef.current = false;
      setPlaying(false);
      localStorage.setItem("portfolio-music", "paused");
      audioRef.current?.pause();
      stopSynth();
      return;
    }
    desiredRef.current = true;
    setPlaying(true);
    localStorage.setItem("portfolio-music", "playing");
    void begin();
  }

  return <div className={`music-player ${playing ? "is-playing" : ""}`}>
    <span className="music-equalizer" aria-hidden="true"><i/><i/><i/></span>
    <span className="music-copy"><b>{trackUrl ? "Background music" : "Island country ambience"}</b><small>{playing ? started ? "Playing softly" : "Starts on first interaction" : "Paused"}</small></span>
    <button type="button" onClick={toggle} aria-label={playing ? "Pause background music" : "Play background music"}>{playing ? <><VolumeX size={16}/><span>Pause</span></> : <><Volume2 size={16}/><span>Play</span></>}</button>
  </div>;
}
