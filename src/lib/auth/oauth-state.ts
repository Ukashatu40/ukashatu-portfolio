import "server-only";

import { randomBytes, timingSafeEqual } from "node:crypto";

/** The OAuth `state` round-trip: ties the callback to the browser that started sign-in. */
export const STATE_COOKIE = "admin_oauth_state";
export const STATE_PATH = "/admin/auth";
export const STATE_TTL_SECONDS = 10 * 60;

export function newState(): string {
  return randomBytes(32).toString("base64url");
}

export function statesMatch(
  expected: string | undefined,
  received: string | null,
): boolean {
  if (!expected || !received) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(received);
  return a.length === b.length && timingSafeEqual(a, b);
}
