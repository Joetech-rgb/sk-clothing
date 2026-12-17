"use client";

import { useEffect } from "react";

/** Registers the service worker on the live site only (it needs HTTPS, and stays off in development). */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // The shop works without it.
    });
  }, []);
  return null;
}
