import "server-only";

import { createHash, randomBytes } from "node:crypto";

import { getDb } from "@/lib/db";

/**
 * Admin sessions: a random 256-bit token in an httpOnly cookie, stored server-side only as
 * a SHA-256 hash. Sessions are absolute (no sliding renewal) and can be revoked by deleting
 * the row, which happens on sign-out.
 */

export const SESSION_TTL_SECONDS = 12 * 60 * 60;

/** `__Host-` binds the cookie to this exact origin over HTTPS (no Domain, Path=/, Secure). */
export const SECURE_COOKIE = "__Host-admin_session";
/** Plain-HTTP development can't use the `__Host-` prefix. */
export const DEV_COOKIE = "admin_session";

export function sessionCookieName(secure: boolean) {
  return secure ? SECURE_COOKIE : DEV_COOKIE;
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(
  user: { githubId: string; githubLogin: string },
  userAgent: string | null,
) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);
  const db = getDb();
  // Housekeeping: expired sessions are useless; drop them while we're here.
  await db.adminSession.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });
  await db.adminSession.create({
    data: {
      tokenHash: hashToken(token),
      githubId: user.githubId,
      githubLogin: user.githubLogin,
      expiresAt,
      userAgent: userAgent?.slice(0, 300) ?? null,
    },
  });
  return { token, expiresAt };
}

export async function findSession(token: string) {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const session = await getDb().adminSession.findUnique({
    where: { tokenHash: hashToken(token) },
  });
  if (!session || session.expiresAt <= new Date()) return null;
  return session;
}

export async function deleteSession(token: string) {
  await getDb().adminSession.deleteMany({
    where: { tokenHash: hashToken(token) },
  });
}
