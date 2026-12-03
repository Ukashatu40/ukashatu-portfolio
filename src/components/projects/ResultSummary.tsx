"use client";

import { useEffect, useRef } from "react";

import { consumeFilterNavigation } from "./filter-focus";

/**
 * "Showing 7 fintech projects". A polite live region that also takes focus after a
 * filter change, so keyboard and screen-reader users land on the new results.
 */
export function ResultSummary({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (consumeFilterNavigation()) ref.current?.focus({ preventScroll: true });
  }, [text]);

  return (
    <p
      ref={ref}
      tabIndex={-1}
      role="status"
      className="scroll-mt-32 rounded-control text-small text-ink-muted focus-visible:outline-offset-4"
    >
      Showing {text}
    </p>
  );
}
