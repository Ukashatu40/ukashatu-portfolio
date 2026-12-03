import "server-only";

import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { isDatabaseConfigured } from "@/lib/db";

import { DEV_COOKIE, findSession, SECURE_COOKIE } from "./session";

/**
 * The admin's data access layer. Every admin page and every server action calls
 * `requireAdmin()`; the proxy's cookie check is only a fast redirect, never the gate.
 */

export type Admin = { githubId: string; login: string };

/** Numeric GitHub user IDs from ADMIN_GITHUB_IDS. IDs, not usernames: usernames can be changed or reclaimed. */
export function allowedGithubIds(): Set<string> {
  return new Set(
    (process.env.ADMIN_GITHUB_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter((id) => /^\d+$/.test(id)),
  );
}

export function isSignInConfigured(): boolean {
  return (
    isDatabaseConfigured() &&
    Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) &&
    allowedGithubIds().size > 0
  );
}

async function sessionToken(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(SECURE_COOKIE)?.value ?? jar.get(DEV_COOKIE)?.value ?? null;
}

/** The signed-in admin, or null. Re-checks the allowlist, so removing an ID revokes access at once. */
export async function getAdmin(): Promise<Admin | null> {
  if (!isDatabaseConfigured()) return null;
  const token = await sessionToken();
  if (!token) return null;
  // The session lookup is a database query and reads the clock; Next.js can't tell either is
  // request-time I/O, so say so. During a request this resolves at once.
  await io();
  const session = await findSession(token);
  if (!session || !allowedGithubIds().has(session.githubId)) return null;
  return { githubId: session.githubId, login: session.githubLogin };
}

export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function currentSessionToken() {
  return sessionToken();
}
