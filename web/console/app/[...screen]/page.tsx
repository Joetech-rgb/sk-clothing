import { notFound } from "next/navigation";
import { findNavItem } from "../../lib/nav";

export default async function ScreenPage({ params }: { params: Promise<{ screen: string[] }> }) {
  const { screen } = await params;
  const item = findNavItem(screen.join("/"));
  if (!item) notFound();
  return (
    <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4">
      <h1 className="text-2xl font-semibold">{item.label}</h1>
      <p className="text-ink-muted">
        This screen is coming in the next stage. Until then, do this in the admin site.
      </p>
    </div>
  );
}
