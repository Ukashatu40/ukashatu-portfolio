import { existsSync } from "node:fs";

import { defineConfig, env } from "prisma/config";

// Prisma's CLI doesn't read Next.js env files; load the local one when it exists.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
