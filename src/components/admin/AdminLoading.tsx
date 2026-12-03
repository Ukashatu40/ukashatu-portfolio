/** Shown at once while an admin page checks the session and loads its records. */
export function AdminLoading() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading" className="animate-pulse motion-reduce:animate-none">
      <div className="h-8 w-48 rounded-control bg-surface" />
      <div className="mt-3 h-4 w-80 max-w-full rounded-control bg-surface" />
      <div className="mt-10 space-y-3">
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="h-14 rounded-card border border-line bg-surface" />
        ))}
      </div>
    </div>
  );
}
