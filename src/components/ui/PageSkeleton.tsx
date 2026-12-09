/** Lightweight loading placeholder for detail pages while content streams in. */
export function PageSkeleton() {
  return (
    <div className="container-page animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="mt-12 h-4 w-28 rounded bg-surface md:mt-20" />
      <div className="mt-12 h-3 w-40 rounded bg-surface" />
      <div className="mt-6 h-16 w-3/4 max-w-2xl rounded-lg bg-surface md:h-20" />
      <div className="mt-8 h-6 w-full max-w-3xl rounded bg-surface" />
      <div className="mt-3 h-6 w-2/3 max-w-2xl rounded bg-surface" />
      <div className="mt-14 h-28 w-full rounded-2xl bg-surface" />
      <div className="mb-24 mt-10 aspect-[21/9] w-full rounded-2xl bg-surface" />
    </div>
  );
}
