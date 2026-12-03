"use client";

/**
 * Set by a filter link on click and read once by the result summary after the new
 * results render, so focus moves to the summary only after a filter change, never on page load.
 */
let pending = false;

export function markFilterNavigation() {
  pending = true;
}

export function consumeFilterNavigation(): boolean {
  const value = pending;
  pending = false;
  return value;
}
