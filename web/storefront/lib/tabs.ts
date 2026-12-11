/** The bottom tab bar shown on phones. Four tabs, matching the design. */
export interface Tab {
  href: string;
  label: string;
  /** True when the current page belongs to this tab. */
  active: (pathname: string) => boolean;
}

export const TABS: readonly Tab[] = [
  { href: "/", label: "Home", active: (p) => p === "/" },
  { href: "/products", label: "Shop", active: (p) => p.startsWith("/products") },
  {
    href: "/cart",
    label: "Bag",
    active: (p) => p.startsWith("/cart") || p.startsWith("/checkout"),
  },
  {
    href: "/orders",
    label: "Track",
    active: (p) => p.startsWith("/orders") || p.startsWith("/payment"),
  },
];

/** The tab for a page, or undefined when the page belongs to none (for example the sign-in page). */
export function activeTab(pathname: string): Tab | undefined {
  return TABS.find((tab) => tab.active(pathname));
}
