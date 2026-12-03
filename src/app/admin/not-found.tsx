import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="mx-auto max-w-lg px-6 py-24">
      <h1 className="text-h2 font-semibold">Not found</h1>
      <p className="mt-2 text-ink-muted">
        That record doesn&apos;t exist, or it was deleted.
      </p>
      <Link
        href="/admin"
        className="mt-6 inline-flex min-h-10 items-center text-small font-semibold text-act"
      >
        Back to the dashboard
      </Link>
    </div>
  );
}
