import type { ReactNode } from "react";
import { cn } from "../cn";

export function SiteFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <footer className={cn("bg-navy text-white", className)}>
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm">{children}</div>
    </footer>
  );
}
