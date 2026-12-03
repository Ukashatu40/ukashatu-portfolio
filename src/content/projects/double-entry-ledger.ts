import type { Project } from "@/types/project";

const repo = "https://github.com/Ukashatu40/double-entry-accounting-ledger-system";
const frontendRepo = "https://github.com/Ukashatu40/ledger-system-frontend";
const file = (path: string) => ({ path, url: `${repo}/blob/main/${path}` });

export const doubleEntryLedger: Project = {
  slug: "double-entry-ledger",
  title: "Double-Entry Accounting Ledger",
  shortDescription:
    "A neo-bank ledger where every entry balances, posted entries can't be changed, and a hash chain shows if anything was altered.",
  fullDescription: [
    "A double-entry ledger for a neo-bank, with 22 transaction types, Indian and Nigerian variants, currency exchange, reversals and financial reports.",
    "An operations console sits on top: forms for all 22 transaction types, plus journals, exchange, reversals, reports and the audit trail. The backend is documented with 8 architecture decision records and 7 incident write-ups.",
  ],
  kind: "Backend + operations console",
  primaryCategory: "fintech",
  categories: ["fintech", "backend", "full-stack"],
  featured: true,
  order: 1,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Built during my internship at Zetheta Algorithms.",
  role: "Sole author",
  screenshots: [],
  relatedProjects: [{ slug: "ledger-ops-console", label: "Its operations console" }],

  repositoryUrl: repo,
  relatedRepositories: [{ label: "Operations console", url: frontendRepo }],
  liveUrl: "https://ledger-system-frontend.vercel.app",
  liveNote: "The live link is the operations console.",

  technologies: ["typescript", "nestjs", "postgresql", "prisma", "nextjs", "fastify", "tanstack-query", "docker"],
  programmingLanguages: ["typescript", "sql"],
  frameworks: ["nestjs", "fastify", "nextjs", "react", "tanstack-query", "react-hook-form", "radix", "tailwindcss"],
  databases: ["postgresql", "prisma"],
  infrastructure: ["docker", "github-actions", "render", "vercel", "pino", "prometheus"],
  developerTools: ["decimal-js", "zod", "jest", "vitest", "playwright", "k6"],

  engineeringConcepts: [
    "double-entry invariant",
    "hash chain",
    "advisory locks",
    "idempotency keys",
    "immutability triggers",
    "table partitioning",
    "serializable isolation",
  ],
  keyFeatures: [
    "22 transaction types, with Indian and Nigerian variants",
    "Currency exchange and reversals",
    "Trial balance, balance sheet and reconciliation reports",
    "Audit module, API-key roles and a global rate limit",
    "Operations console with a form for every transaction type",
  ],
  problem:
    "A ledger has to guarantee that money is never created or lost, even when many requests hit the same account at once, and that nobody can quietly rewrite history.",
  solution:
    "Every journal entry is checked to balance before it is written. Posted entries are insert-only, enforced in PostgreSQL itself. Each entry carries a SHA-256 hash of the one before, so tampering shows up in a verification run, and balance changes run under locks taken in a fixed order.",
  architecture: {
    summary:
      "Architecture: the operations console calls the transaction API through a server-side proxy; requests pass an idempotency check and the ledger service, which writes insert-only entries to PostgreSQL, hash-chains them and feeds reporting.",
    caption: "Figure 2. How a transaction reaches the ledger.",
    description: [
      "The console never holds the API key: a server-side proxy route in the Next.js app adds it to each request. The API maps the key to a role, then checks the idempotency key before anything is posted.",
      "The ledger service validates that debits equal credits and writes entries inside one database transaction. Reports read the ledger entries directly; snapshots only speed up current-balance reads.",
    ],
    flow: [
      { id: "console", kind: "ui", title: "Operations console", short: "Console", detail: "Server-side API proxy" },
      { id: "api", kind: "service", title: "Transaction API", short: "API", detail: "API key → role guard" },
      { id: "idempotency", kind: "service", title: "Idempotency check", short: "Idempotency", detail: "Key + request hash" },
      { id: "ledger", kind: "service", title: "Ledger service", short: "Ledger", detail: "Debits must equal credits" },
      { id: "db", kind: "store", title: "PostgreSQL", detail: "Insert-only, triggers" },
    ],
    branches: [
      { from: "ledger", via: "sync", node: { id: "hash", kind: "service", title: "Hash chain", detail: "SHA-256 per entry" } },
      { from: "db", via: "sync", node: { id: "reports", kind: "service", title: "Reporting", detail: "Trial balance, sheets" } },
    ],
    preview: ["idempotency", "ledger", "db"],
  },
  challenges: [
    {
      title: "Every entry balances",
      problem: "A journal entry whose debits and credits differ would create or destroy money.",
      approach:
        "The ledger service rejects any entry whose debit and credit totals differ. Amounts use decimal arithmetic, never floating point, and enter the system through one conversion point.",
      evidence: [file("src/ledger/ledger.service.ts")],
    },
    {
      title: "No double spending",
      problem: "Two debits on the same account, arriving together, must not both pass the balance check.",
      approach:
        "A transaction-scoped advisory lock keyed on the account is taken before the balance check. Transfers lock accounts in ascending ID order so two transfers can't deadlock, and rows are read with SELECT … FOR UPDATE.",
      evidence: [file("src/database/database.service.ts"), file("src/ledger/ledger.repository.ts")],
    },
    {
      title: "History can't be edited",
      problem: "Posted entries must never change, even if application code has a bug.",
      approach:
        "Three layers: the service only ever inserts; PostgreSQL triggers reject updates and deletes on ledger entries; corrections are new, offsetting reversal entries.",
      evidence: [file("database/triggers/003_immutability_triggers.sql")],
    },
    {
      title: "Tampering is detectable",
      problem: "If someone edits the database directly, it should show.",
      approach:
        "Each entry stores a SHA-256 hash chained to the previous entry. A script recomputes the chain and reports any break.",
      evidence: [file("src/ledger/hash-chain.service.ts"), file("scripts/verify-hashes.ts")],
    },
    {
      title: "Retries are safe",
      problem: "A client that retries a request must not post it twice.",
      approach:
        "Idempotency keys are stored with a hash of the request body, so a repeat replays the stored response and a reused key with a different body is rejected with 409 Conflict.",
      evidence: [file("src/transactions/idempotency.service.ts")],
    },
    {
      title: "The ledger table can grow",
      problem: "An append-only table only gets bigger.",
      approach: "Ledger entries are partitioned in PostgreSQL, with a script to manage partitions.",
      evidence: [file("database/triggers/008_partition_ledger_entries.sql"), file("scripts/manage-partitions.ts")],
    },
  ],
  engineeringDecisions: [
    {
      title: "Advisory locks against double spending",
      decision:
        "Take a transaction-scoped PostgreSQL advisory lock per account before any balance check, acquired in ascending account order.",
      reference: { label: "ADR-002", url: `${repo}/blob/main/docs/architecture/ADR-002-concurrency-strategy.md` },
    },
    {
      title: "Immutability in three layers",
      decision: "Application code that only inserts, database triggers that refuse changes, and reversals for corrections.",
      reference: { label: "ADR-003", url: `${repo}/blob/main/docs/architecture/ADR-003-immutability-strategy.md` },
    },
    {
      title: "Exact money arithmetic",
      decision:
        "Store amounts as NUMERIC(19,4) and exchange rates as NUMERIC(18,8); do all arithmetic in decimal.js with half-up rounding.",
      reference: { label: "ADR-004", url: `${repo}/blob/main/docs/architecture/ADR-004-fx-precision-strategy.md` },
    },
    {
      title: "Reports read the ledger itself",
      decision:
        "Every report queries ledger entries as of a date. Balance snapshots exist only for fast current-balance reads, never as the source of truth.",
      reference: { label: "ADR-005", url: `${repo}/blob/main/docs/architecture/ADR-005-reporting-strategy.md` },
    },
  ],
  testing: {
    summary: "62 Jest spec files in the backend and 8 test files in the console.",
    items: [
      "47 unit specs, 23 of them for transaction handlers",
      "15 integration specs, including concurrency, reversal concurrency and stress tests",
      "k6 load-test scripts",
      "Console: 7 Vitest files and a Playwright accessibility test using axe",
    ],
  },
  deployment: {
    summary: "Containerised, with CI on both repositories.",
    items: [
      "Dockerfile and Docker Compose with PostgreSQL, a separate test database, the API and pgAdmin",
      "GitHub Actions for CI and coverage",
      "A Render blueprint for the API with a Neon database",
      "The console runs its own CI (typecheck, lint, test, build) and is deployed on Vercel",
    ],
  },
};
