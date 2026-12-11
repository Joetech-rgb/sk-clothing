"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../lib/cart/use-cart";
import { TABS } from "../lib/tabs";
import { BagIcon, HomeIcon, ShopIcon, TrackIcon } from "./icons";

const ICONS = [HomeIcon, ShopIcon, BagIcon, TrackIcon] as const;

/** Phone navigation, fixed at the bottom like the design. Hidden from tablet width up. */
export function BottomTabBar() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav
      aria-label="Tabs"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <ul className="grid grid-cols-4">
        {TABS.map((tab, index) => {
          const Icon = ICONS[index] ?? HomeIcon;
          const active = tab.active(pathname);
          const isBag = tab.href === "/cart";
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                aria-label={isBag && count > 0 ? `${tab.label} (${count})` : undefined}
                className={`relative flex min-h-14 flex-col items-center justify-center gap-0.5 border-t-2 text-xs ${
                  active ? "border-sky font-semibold text-ink" : "border-transparent text-ink-muted"
                }`}
              >
                <span className="relative">
                  <Icon />
                  {isBag && count > 0 && (
                    <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky px-1 text-[10px] font-semibold text-on-sky">
                      {count}
                    </span>
                  )}
                </span>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
