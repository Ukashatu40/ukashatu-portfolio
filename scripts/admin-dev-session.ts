/**
 * Local testing only: creates an admin session without GitHub, for a database on this machine.
 *
 *   npm run admin:dev-session -- <github-id> [login]
 *
 * Prints a session token. Set it as the `admin_session` cookie on http://localhost, and start
 * the app with that GitHub ID in ADMIN_GITHUB_IDS. Refuses to run against a remote database,
 * so it can't mint sessions in production.
 */
import { createHash, randomBytes } from "node:crypto";
import { existsSync } from "node:fs";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const [githubId, login = "local-test"] = process.argv.slice(2);
const connectionString = process.env.DATABASE_URL ?? "";
const host = (() => {
  try {
    return new URL(connectionString).hostname;
  } catch {
    return "";
  }
})();

if (!githubId || !/^\d+$/.test(githubId)) {
  console.error("Usage: npm run admin:dev-session -- <numeric-github-id> [login]");
  process.exit(1);
}
if (!["localhost", "127.0.0.1", "::1", "[::1]"].includes(host) || process.env.NODE_ENV === "production") {
  console.error("Refusing: this script only runs against a database on this machine.");
  process.exit(1);
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
const token = randomBytes(32).toString("base64url");

db.adminSession
  .create({
    data: {
      tokenHash: createHash("sha256").update(token).digest("hex"),
      githubId,
      githubLogin: login,
      expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
      userAgent: "admin-dev-session script",
    },
  })
  .then(() => console.log(token))
  .finally(() => db.$disconnect());
