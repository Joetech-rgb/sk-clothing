"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchStaffAccess } from "../lib/access";
import type { Access } from "../lib/access";
import { visibleNav } from "../lib/nav";

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL ?? "";

function Message({ children }: { children: React.ReactNode }) {
  return <p className="rounded-card border border-line bg-surface p-4 text-ink">{children}</p>;
}

/** The staff console frame: header, navigation by permission, and an honest message when access is not known. */
export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const [access, setAccess] = useState<Access | "loading">("loading");
  // A development-only way to look at the screens without a backend: add ?sample=1 to the address.
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" &&
      new URLSearchParams(window.location.search).get("sample") === "1"
    ) {
      setPreview(true);
    }
    let alive = true;
    void fetchStaffAccess().then((value) => {
      if (alive) setAccess(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  const items = access !== "loading" && access.status === "ready" ? visibleNav(access.permissions) : [];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="font-display text-lg font-semibold text-ink">
            S.K Console
          </Link>
          <span className="text-sm text-ink-muted">Staff only</span>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 p-4 md:flex-row">
        {items.length > 0 && (
          <nav aria-label="Console" className="md:w-60">
            <ul className="flex gap-2 overflow-x-auto md:flex-col">
              {items.map((item) => (
                <li key={item.slug} className="shrink-0">
                  <Link
                    href={`/${item.slug}`}
                    className="flex min-h-11 items-center rounded-control px-3 text-ink hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <main id="main" className="min-w-0 flex-1">
          {preview && children}
          {!preview && access === "loading" && <Message>Checking your access.</Message>}
          {!preview && access !== "loading" && access.status === "signed_out" && (
            <Message>
              Please sign in to continue.{" "}
              {ADMIN_URL && (
                <a className="underline" href={ADMIN_URL}>
                  Open the admin sign-in
                </a>
              )}
            </Message>
          )}
          {!preview && access !== "loading" && access.status === "not_staff" && (
            <Message>This area is for staff only.</Message>
          )}
          {!preview && access !== "loading" && access.status === "unavailable" && (
            <Message>
              We could not read your access list yet, so no screens are shown. Use the admin site for
              now.
            </Message>
          )}
          {!preview && access !== "loading" && access.status === "ready" && children}
        </main>
      </div>
    </div>
  );
}
