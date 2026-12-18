"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

export default function LandingNav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node &&
          !nav.current?.contains(event.target) && !toggle.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1101px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" className="menu-toggle" ref={toggle} aria-expanded={open}
        aria-controls="landing-nav" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="landing-nav" ref={nav} aria-label="Main" onClick={() => setOpen(false)}>
        {children}
      </nav>
    </>
  );
}
