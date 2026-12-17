import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-3 py-8 text-center">
      <h1 className="text-2xl font-semibold">We could not find that page</h1>
      <p className="text-ink-muted">It may have moved, or the address may be wrong.</p>
      <Link
        href="/products"
        className="inline-flex min-h-11 items-center justify-center self-center rounded-control bg-accent px-4 text-base font-medium text-on-accent hover:bg-accent-hover"
      >
        Browse products
      </Link>
    </div>
  );
}
