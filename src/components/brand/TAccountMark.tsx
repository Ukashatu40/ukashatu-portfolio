import { cn } from "@/lib/cn";

/**
 * The site mark: a T-account, the device accountants use to show that debits
 * (left arm) and credits (right arm) balance. Both arms are the same length on purpose.
 */
export function TAccountMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-6 shrink-0", className)}>
      <path d="M3 6.5 H21" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M12 6.5 V20" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  );
}
