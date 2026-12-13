"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

const ALT =
  "Emily sits at the kitchen table with her iPad, Bible and journal while Heather stands behind her with a mug. Both look up and smile.";

type Mode = "loading" | "still" | "playing" | "paused" | "ended" | "error";

export default function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<Mode>("loading");
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Only attempt autoplay on mount. A late start must not replace the still.
    let active = true;
    const showStill = () => {
      if (!active) return;
      active = false;
      v.pause();
      setMode(current => current === "loading" ? "still" : current);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = setTimeout(showStill, 0);
      return () => clearTimeout(timer);
    }

    v.muted = true;
    const timer = setTimeout(showStill, 2500);
    v.play().then(() => clearTimeout(timer), showStill);
    return () => {
      active = false;
      clearTimeout(timer);
      v.pause();
    };
  }, []);

  const inProgress = mode === "playing" || mode === "paused";
  const still = mode === "loading" || mode === "still" || mode === "error";

  function handleSound() {
    const v = videoRef.current;
    if (!v) return;
    if (inProgress) {
      v.muted = !v.muted;
      return;
    }

    // Keep unmuting and playback in the same click, including on iOS.
    if (mode === "ended") v.currentTime = 0;
    v.muted = false;
    v.play().catch(() => {
      v.muted = true;
      setMode(v.error ? "error" : "still");
    });
  }

  function togglePlayback() {
    const v = videoRef.current;
    if (!v || v.ended) return;
    if (v.paused) v.play().catch(() => setMode(v.error ? "error" : "paused"));
    else v.pause();
  }

  return (
    <>
      {still && <img src="/images/hero.jpg" alt={ALT} />}
      <video
        ref={videoRef}
        className="hero-video"
        style={{ opacity: inProgress || mode === "ended" ? 1 : 0 }}
        muted={muted}
        playsInline
        preload="auto"
        src="/video/AHT_opening_heather_hi_15s.mp4"
        aria-hidden={still}
        aria-label={ALT + " Over soft room sounds, Heather says “Hi.”"}
        onVolumeChange={event => setMuted(event.currentTarget.muted)}
        onPlaying={event => { if (!event.currentTarget.paused) setMode("playing"); }}
        onPause={event => {
          if (!event.currentTarget.ended) {
            setMode(current => current === "playing" ? "paused" : current);
          }
        }}
        onEnded={() => setMode("ended")}
        onError={() => setMode("error")}
      >
        <track
          kind="captions"
          src="/video/AHT_opening_heather_hi_15s.vtt"
          srcLang="en"
          label="English"
          default
        />
      </video>
      {mode !== "loading" && mode !== "error" && (
        <div className="hero-controls">
          <button type="button" onClick={handleSound}>
            {inProgress ? (muted ? "Sound on" : "Mute") :
              mode === "ended" ? "Replay with sound" : "Play with sound"}
          </button>
          {inProgress && (
            <button type="button" onClick={togglePlayback}
              aria-label={mode === "playing" ? "Pause opening video" : "Resume opening video"}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d={mode === "playing" ? "M3 2h3v12H3zM10 2h3v12h-3z" : "M3 1l11 7-11 7z"} />
              </svg>
            </button>
          )}
        </div>
      )}
    </>
  );
}
