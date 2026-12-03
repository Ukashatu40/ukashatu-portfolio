import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/prisma/client";

/**
 * One Prisma client per server process. In development the module is re-evaluated on
 * every edit, so the client is parked on globalThis to avoid opening a new pool each time.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getDb(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL isn't set. Copy .env.example to .env.local, or run without the admin.");
  }
  if (!globalForPrisma.prisma) {
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 5 });
    globalForPrisma.prisma = new PrismaClient({
      adapter,
      // Prisma's 5 s default is tight for a hosted database far away: an admin save that renames a
      // project runs ten or more statements, each a network round trip.
      transactionOptions: { maxWait: 10_000, timeout: 20_000 },
    });
  }
  return globalForPrisma.prisma;
}
