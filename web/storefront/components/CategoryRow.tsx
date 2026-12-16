import Link from "next/link";
import { productsHref } from "../lib/catalog/browse";
import type { BrowseParams } from "../lib/catalog/browse";

interface Category {
  id: number;
  name: string;
  slug: string;
}

/** Circular category buttons in a scrolling row, like the design. Picking one starts a fresh list. */
export function CategoryRow({
  categories,
  activeSlug,
  base,
}: {
  categories: readonly Category[];
  activeSlug?: string;
  base: BrowseParams;
}) {
  if (categories.length === 0) return null;
  const fresh = { ...base, cursor: undefined };
  const circle = (active: boolean) =>
    `flex h-16 w-16 items-center justify-center rounded-full font-display text-2xl font-semibold ${
      active ? "bg-accent text-on-accent" : "bg-surface-muted text-ink"
    }`;
  return (
    <nav aria-label="Categories">
      <ul className="flex gap-5 overflow-x-auto pb-2">
        <li className="shrink-0">
          <Link
            href={productsHref({ ...fresh, category: undefined })}
            aria-current={activeSlug ? undefined : "page"}
            className="flex w-20 flex-col items-center gap-2 text-center text-sm text-ink"
          >
            <span aria-hidden="true" className={circle(!activeSlug)}>
              All
            </span>
            All
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category.id} className="shrink-0">
            <Link
              href={productsHref({ ...fresh, category: category.slug })}
              aria-current={activeSlug === category.slug ? "page" : undefined}
              className="flex w-20 flex-col items-center gap-2 text-center text-sm text-ink"
            >
              <span aria-hidden="true" className={circle(activeSlug === category.slug)}>
                {category.name.charAt(0).toUpperCase()}
              </span>
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
