"use client";

import { useEffect, useState } from "react";
import { FADE_MS, SPLASH_KEY, SPLASH_MS, shouldShowSplash } from "../lib/splash";
import { Logo } from "./Logo";

/** A short branded opening, once per browser session. The page loads underneath it. */
export function Splash() {
  const [phase, setPhase] = useState<"showing" | "leaving" | "gone">("showing");

  useEffect(() => {
    let seen: string | null = null;
    try {
      seen = window.sessionStorage.getItem(SPLASH_KEY);
    } catch {
      // Storage may be blocked; the splash then plays once per page load.
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!shouldShowSplash(seen, reduced)) {
      setPhase("gone");
      return;
    }
    const leave = setTimeout(() => setPhase("leaving"), SPLASH_MS);
    const finish = setTimeout(() => {
      try {
        window.sessionStorage.setItem(SPLASH_KEY, "1");
      } catch {
        // Ignore.
      }
      setPhase("gone");
    }, SPLASH_MS + FADE_MS);
    return () => {
      clearTimeout(leave);
      clearTimeout(finish);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      className={`splash ${phase === "leaving" ? "splash-leaving" : ""}`}
      role="status"
      aria-label="Loading S.K Clothing"
    >
      <div className="splash-glow" aria-hidden="true" />
      <div className="relative">
        <Logo size="lg" stacked />
      </div>
    </div>
  );
}
