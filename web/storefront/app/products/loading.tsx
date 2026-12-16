/** A placeholder shown while the product list loads, so the page does not jump. */
export default function LoadingProducts() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading products">
      <div className="h-8 w-40 animate-pulse rounded-control bg-surface-muted" />
      <div className="h-11 w-full animate-pulse rounded-control bg-surface-muted" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="aspect-square w-full animate-pulse rounded-card bg-surface-muted" />
            <div className="h-5 w-3/4 animate-pulse rounded-control bg-surface-muted" />
            <div className="h-4 w-1/2 animate-pulse rounded-control bg-surface-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
