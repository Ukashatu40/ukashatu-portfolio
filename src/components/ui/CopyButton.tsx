"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

/** Copies a value to the clipboard and announces the result to screen readers. */
type Props = {
  value: string;
  /** Accessible name, e.g. "Copy email address". */
  label: string;
  /** Announced after a successful copy, e.g. "Email address copied". */
  copiedMessage: string;
};

export function CopyButton({ value, label, copiedMessage }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-control px-3 text-small text-ink-muted transition-colors duration-150 hover:bg-raised hover:text-ink"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" className="size-4 text-ok" strokeWidth={1.75} />
        ) : (
          <Copy aria-hidden="true" className="size-4" strokeWidth={1.75} />
        )}
        <span className="sr-only">{label}</span>
        <span aria-hidden="true">
          {status === "copied" ? "Copied" : status === "failed" ? "Couldn't copy" : "Copy"}
        </span>
      </button>
      <span role="status" className="sr-only">
        {status === "copied" ? copiedMessage : status === "failed" ? "Couldn't copy. Select the text instead." : ""}
      </span>
    </>
  );
}
