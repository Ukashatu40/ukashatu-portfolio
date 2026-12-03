import { ButtonLink } from "@/components/ui/ButtonLink";

/** The one decorative drawing on the site: a node whose connection goes nowhere. */
function DisconnectedNode() {
  return (
    <svg viewBox="0 0 220 64" aria-hidden="true" className="h-auto w-56">
      <rect x="0.5" y="4.5" width="120" height="55" rx="6" fill="var(--raised)" stroke="var(--line-strong)" />
      <circle cx="106" cy="18" r="3.5" fill="var(--fault)" />
      <path d="M121 32 H170" stroke="var(--data)" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M182 24 L198 40 M198 24 L182 40" stroke="var(--fault)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function NotFoundContent() {
  return (
    <section aria-labelledby="not-found-title" className="page-container py-24 md:py-32">
      <DisconnectedNode />
      <h1 id="not-found-title" className="mt-10 max-w-[20ch] font-wide text-display font-semibold">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-[50ch] text-body-lg text-ink-muted">
        The link may be out of date, or the page hasn&apos;t been published yet.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </section>
  );
}
