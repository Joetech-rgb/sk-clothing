"use client";

import { useEffect, useState } from "react";
import { Button } from "@sk/ui";
import { INSTALL_DISMISSED_KEY, readDismissedAt, shouldOfferInstall } from "../lib/pwa/install";

interface InstallEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function wasDismissedRecently(): boolean {
  try {
    const stored = readDismissedAt(window.localStorage.getItem(INSTALL_DISMISSED_KEY));
    return !shouldOfferInstall(Date.now(), stored);
  } catch {
    return false;
  }
}

function rememberDismissal(): void {
  try {
    window.localStorage.setItem(INSTALL_DISMISSED_KEY, String(Date.now()));
  } catch {
    // Storage may be blocked. The banner simply shows again next time.
  }
}

/**
 * Offers to install the shop on the home screen. Android and desktop Chrome give us an install
 * button; iPhone has none, so it shows a one-line how-to instead. "Not now" hides it for a week.
 * It sits above the phone tab bar.
 */
export function InstallPrompt() {
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);
  const [iosTip, setIosTip] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (wasDismissedRecently()) {
      setHidden(true);
      return;
    }
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as { standalone?: boolean }).standalone === true;
    if (isIos && !installed) setIosTip(true);

    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (hidden || (!installEvent && !iosTip)) return null;

  function dismiss() {
    rememberDismissal();
    setHidden(true);
  }

  async function install() {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
    dismiss();
  }

  return (
    <div
      role="region"
      aria-label="Install the app"
      className="fixed inset-x-3 bottom-20 z-30 flex flex-col gap-2 rounded-card border border-line bg-surface p-3 shadow-lg md:bottom-3"
    >
      <p className="text-ink">
        {installEvent
          ? "Install S.K Clothing on your phone for faster shopping."
          : "To install S.K Clothing, tap Share, then Add to Home Screen."}
      </p>
      <div className="flex gap-2">
        {installEvent && (
          <Button onClick={install} fullWidth>
            Install
          </Button>
        )}
        <Button variant="secondary" onClick={dismiss} fullWidth>
          Not now
        </Button>
      </div>
    </div>
  );
}
