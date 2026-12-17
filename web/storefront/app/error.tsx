"use client";

import { Button } from "@sk/ui";

/** Shown when a page fails to load. The customer can try again without losing their cart. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-3 py-8 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-ink-muted">Please try again. Your cart is safe.</p>
      <Button className="self-center" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
