export default function LoadingProduct() {
  return (
    <div className="grid gap-6 md:grid-cols-2" aria-busy="true" aria-label="Loading product">
      <div className="aspect-square w-full animate-pulse rounded-card bg-surface-muted" />
      <div className="flex flex-col gap-3">
        <div className="h-8 w-3/4 animate-pulse rounded-control bg-surface-muted" />
        <div className="h-5 w-1/3 animate-pulse rounded-control bg-surface-muted" />
        <div className="h-24 w-full animate-pulse rounded-control bg-surface-muted" />
        <div className="h-11 w-full animate-pulse rounded-control bg-surface-muted" />
      </div>
    </div>
  );
}
