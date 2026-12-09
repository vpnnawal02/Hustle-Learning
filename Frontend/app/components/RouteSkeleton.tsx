/**
 * Instant-navigation fallback for dynamic routes.
 *
 * Next.js serves an instant static shell while the params-dependent page
 * resolves; this skeleton fills that moment so every `await params`
 * route has a Suspense boundary. Purely presentational.
 */
export default function RouteSkeleton({ lines = 6 }: { lines?: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="flex flex-col gap-4"
    >
      <div className="h-9 w-2/3 animate-pulse rounded bg-surface-muted" />
      <div className="h-4 w-1/3 animate-pulse rounded bg-surface-muted" />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 w-full animate-pulse rounded bg-surface-muted"
          style={{ maxWidth: i % 3 === 2 ? "62%" : "100%" }}
        />
      ))}
    </div>
  );
}
