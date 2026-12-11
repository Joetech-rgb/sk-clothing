"use client";

import Link from "next/link";
import { useCart } from "../lib/cart/use-cart";
import { BagIcon } from "./icons";

/** The header's cart link: a bag with the number of items in the browser's cart. */
export function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? `Cart (${count})` : "Cart"}
      className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-control px-2 text-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <BagIcon />
      {count > 0 && (
        <span className="absolute right-0 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sky px-1 text-xs font-semibold text-on-sky">
          {count}
        </span>
      )}
    </Link>
  );
}
