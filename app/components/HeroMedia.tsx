"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO = "/video/AHT_Morning_Welcome_Silent_24s_1080p.mp4";
const POSTER = "/images/AHT_Morning_Welcome_Steady_Smile_Final.jpg";
const ALT = "Emily opens At His Table on her iPad, then Heather and Emily look up and smile.";
type Mode = "loading" | "playing" | "paused" | "ended" | "still";

export default function HeroMedia() {
  const film = useRef<HTMLVideoElement>(null);
  const lastFrame = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("loading");

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    const fallback = () => {
      if (!active) return;
      video.pause();
      setMode("still");
    };
    const onPreferenceChange = () => { if (motion.matches) fallback(); };
    motion.addEventListener("change", onPreferenceChange);
    // Try inline playback once. Leave the play button available in Low Power Mode.
    if (motion.matches) {
      queueMicrotask(fallback);
    } else {
      video.muted = true;
      void video.play().catch(fallback);
    }
    return () => {
      active = false;
      motion.removeEventListener("change", onPreferenceChange);
      video.pause();
    };
  }, []);

  // Freeze the actual HD closing frame so that scrolling offscreen and back
  // cannot swap the greeting for the opening frame on a mobile browser.
  function finish() {
    const video = film.current;
    const canvas = lastFrame.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !video?.videoWidth || video.readyState < 2) {
      setMode("still");
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    setMode("ended");
  }

  function toggle() {
    const video = film.current;
    if (!video) return;
    if (!video.paused && !video.ended) {
      video.pause();
      return;
    }
    if (video.error) video.load();
    if (mode === "ended" || mode === "still") video.currentTime = 0;
    video.muted = true;
    void video.play().catch(() => setMode("still"));
  }

  const playing = mode === "playing";
  const label = playing ? "Pause film" : mode === "ended" ? "Replay film" : "Play film";
  return (
    <figure className="hero-media-frame" aria-label={ALT}>
      <video
        ref={film}
        src={VIDEO}
        aria-hidden="true"
        muted
        playsInline
        preload="none"
        onPlaying={() => setMode("playing")}
        onPause={() => setMode(previous => previous === "playing" ? "paused" : previous)}
        onEnded={finish}
        onError={() => setMode("still")}
      />
      <canvas ref={lastFrame} aria-hidden="true" hidden={mode !== "ended"} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={POSTER} alt="" hidden={mode !== "still"} />
      <button className="hero-control" type="button" aria-label={label}
        data-playing={playing} onClick={toggle}>
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> :
            mode === "ended" ? <path d="M3.2 8A7.1 7.1 0 1 1 4.1 14M3.1 3.3V8h4.8"
              fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" /> :
            <path d="M5 3L16 10 5 17z" />}
        </svg>
      </button>
    </figure>
  );
}
