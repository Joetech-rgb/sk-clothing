import type { ComponentType, ReactNode } from "react";
import { cn } from "../cn";

export interface NavItem {
  label: string;
  href: string;
}

/** A plain anchor, or a framework link such as next/link, passed in by the app. */
export type LinkLike =
  | "a"
  | ComponentType<{ href: string; className?: string; children?: ReactNode }>;

export interface SiteHeaderProps {
  /** The shop's name or logo. Its text is the home link's accessible name. */
  shopName: ReactNode;
  nav: readonly NavItem[];
  linkAs?: LinkLike;
  /** Right-hand slot, for example the cart and sign-in links supplied by the app. */
  actions?: ReactNode;
  className?: string;
}

const linkStyle =
  "inline-flex min-h-11 items-center rounded-control px-3 text-base text-ink " +
  "hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Sticky top bar. On phones the main links move to the bottom tab bar, so they are hidden here. */
export function SiteHeader({ shopName, nav, linkAs, actions, className }: SiteHeaderProps) {
  const L: LinkLike = linkAs ?? "a";
  return (
    <header
      className={cn(
        "sticky top-0 z-10 border-b border-line bg-surface/95 backdrop-blur",
        className,
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded-control focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center gap-x-4 px-4 py-2">
        <L href="/" className={cn(linkStyle, "pl-0")}>
          {shopName}
        </L>
        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 md:flex">
          {nav.map((item) => (
            <L key={item.href} href={item.href} className={linkStyle}>
              {item.label}
            </L>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">{actions}</div>
      </div>
    </header>
  );
}
