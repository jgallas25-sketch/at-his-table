"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

const ALT =
  "Emily sits at the kitchen table with her iPad, Bible and journal while Heather stands behind her with a mug; Heather looks up with a bright, welcoming smile.";

const VIDEO = "/video/AHT_Morning_Welcome_Silent_24s_480p.mp4";
const POSTER = "/images/AHT_Morning_Welcome_Steady_Smile_Final.jpg";

// Play the silent opening once, then keep its matching final smile on screen.
// A real still also survives browsers releasing the video surface offscreen.
export default function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"loading" | "playing" | "still">("loading");

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    let active = true;
    let started = false;
    const showStill = () => {
      if (!active) return;
      v.pause();
      setMode("still");
    };
    const onPlaying = () => {
      if (!active) return;
      started = true;
      setMode("playing");
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = setTimeout(showStill, 0);
      return () => {
        active = false;
        clearTimeout(timer);
      };
    }

    v.muted = true;
    v.addEventListener("playing", onPlaying);
    v.addEventListener("ended", showStill);
    v.addEventListener("error", showStill);
    v.play().catch(showStill);
    const giveUp = setTimeout(() => {
      if (!started) showStill();
    }, 10000);

    return () => {
      active = false;
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("ended", showStill);
      v.removeEventListener("error", showStill);
      clearTimeout(giveUp);
      v.pause();
    };
  }, []);

  const replay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.currentTime = 0;
    v.play().catch(() => setMode("still"));
  };

  return (
    <>
      <img src={POSTER} alt={ALT} aria-hidden={mode === "playing"} />
      <video
        ref={videoRef}
        className="hero-video"
        style={{ opacity: mode === "playing" ? 1 : 0 }}
        muted
        playsInline
        preload="auto"
        poster={POSTER}
        aria-label={ALT}
        aria-hidden={mode !== "playing"}
      >
        <source src={VIDEO} type="video/mp4" />
      </video>
      {mode === "still" && <button type="button" className="hero-replay" onClick={replay}>↻ Replay opening</button>}
    </>
  );
}
