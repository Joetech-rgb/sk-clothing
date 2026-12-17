import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "You are offline" };

export default function OfflinePage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-3 py-8 text-center">
      <h1 className="text-2xl font-semibold">You are offline</h1>
      <p className="text-ink-muted">
        We could not reach the shop. Check your connection, then try again.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center justify-center self-center rounded-control bg-accent px-4 text-base font-medium text-on-accent hover:bg-accent-hover"
      >
        Try again
      </Link>
    </div>
  );
}
