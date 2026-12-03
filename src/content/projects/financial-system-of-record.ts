import type { Project } from "@/types/project";

/** Employment work: described at the architecture level only. No code, screenshots or business rules. */
export const financialSystemOfRecord: Project = {
  slug: "financial-system-of-record",
  title: "Financial System of Record",
  shortDescription:
    "An internal finance backend for expenses, payroll and financial periods, with a tamper-evident audit log and encrypted payroll data.",
  fullDescription: [
    "The company's internal system of record for finance: expenses, payroll, financial periods, reporting, audit and compliance.",
    "It is organised as bounded contexts with separate command and query sides, and every change that other parts of the system need to know about goes through a transactional outbox.",
  ],
  kind: "Backend",
  primaryCategory: "fintech",
  categories: ["fintech", "backend"],
  featured: true,
  order: 5,
  year: 2026,
  provenance: "employment",
  provenanceNote: "Built at Ratel Plus.",
  role: "Sole author (245 commits)",
  screenshots: [],

  technologies: ["typescript", "nestjs", "postgresql", "prisma", "bullmq", "redis", "opentelemetry", "docker"],
  programmingLanguages: ["typescript"],
  frameworks: ["nestjs", "fastify"],
  databases: ["postgresql", "prisma", "redis"],
  messaging: ["bullmq"],
  infrastructure: ["docker", "github-actions", "caddy", "opentelemetry", "prometheus", "pino", "amazon-s3"],
  developerTools: ["jest", "swagger", "jwt", "clamav", "handlebars"],

  engineeringConcepts: [
    "transactional outbox",
    "hash-chained audit log",
    "envelope encryption",
    "bounded contexts",
    "cqrs",
    "multi-tenant access",
    "idempotency keys",
  ],
  keyFeatures: [
    "Expenses, payroll and financial periods as separate bounded contexts",
    "Uploads through presigned S3 URLs, scanned for malware before use",
    "CSV import",
    "Email notifications from templates",
    "Permission-based access scoped to each organisation",
  ],
  problem:
    "Finance data has to be trustworthy after the fact: auditors need to know nothing was changed, payroll figures must stay private even from people who can read the database, and events must reach other systems exactly when the change that caused them is committed.",
  solution:
    "State changes and their outgoing events are written in one transaction and dispatched by background jobs, an inbox deduplicates what comes in, the audit log is hash-chained with a verifier, and salary line items are encrypted with per-record keys.",
  architecture: {
    summary:
      "Architecture: the finance API checks organisation-scoped permissions and hands commands to bounded contexts, which write state and outbox events to PostgreSQL in one transaction; BullMQ jobs dispatch the outbox, and an inbox deduplicates incoming events.",
    caption: "Figure 2. From a command to a published event.",
    description: [
      "Each bounded context (expenses, payroll, financial periods) has its own commands and queries. A command writes its changes and the events they cause in the same database transaction, so an event is never published for a change that rolled back.",
      "BullMQ jobs dispatch the outbox and redeliver failures, import CSV files, scan uploads with ClamAV and send notifications. Every change is also written to a hash-chained audit log.",
    ],
    flow: [
      { id: "api", kind: "service", title: "Finance API", short: "API", detail: "Org-scoped permissions" },
      { id: "contexts", kind: "service", title: "Bounded contexts", short: "Contexts", detail: "Expenses, payroll, periods" },
      { id: "db", kind: "store", title: "PostgreSQL", detail: "State + outbox, one commit" },
      { id: "dispatch", kind: "queue", title: "Outbox dispatcher", short: "Dispatcher", detail: "BullMQ jobs, redelivery" },
      { id: "inbox", kind: "service", title: "Inbox", detail: "Deduplicated consumers", via: "async" },
    ],
    branches: [
      { from: "api", via: "sync", node: { id: "uploads", kind: "external", title: "Object storage", short: "Uploads", detail: "Presigned, scanned" } },
      { from: "contexts", via: "sync", node: { id: "audit", kind: "service", title: "Audit log", detail: "Hash-chained" } },
    ],
    preview: ["contexts", "db", "dispatch"],
  },
  challenges: [
    {
      title: "Events and state never disagree",
      problem: "Publishing an event after a commit can fail, and publishing before it can announce a change that never happened.",
      approach:
        "A transactional outbox stores events in the same transaction as the change; background jobs dispatch and redeliver them, and an inbox on the receiving side drops duplicates.",
    },
    {
      title: "An audit log that can be checked",
      problem: "An audit log is only useful if you can prove it hasn't been edited.",
      approach:
        "Each audit record is chained to the previous one by hash, a verifier service recomputes the chain, and a database hardening script restricts changes to the table.",
    },
    {
      title: "Payroll stays private",
      problem: "Salary figures shouldn't be readable by anyone who can query the database.",
      approach: "Salary line items are encrypted with AES-GCM envelope encryption: each record's key is itself encrypted by a master key.",
    },
    {
      title: "One deployment, many organisations",
      problem: "Users from one organisation must never see another's records.",
      approach: "A permission guard checks each request's permissions and scopes it to the user's organisation.",
    },
    {
      title: "Uploaded files are untrusted",
      problem: "Receipts and documents come from users and could carry malware.",
      approach: "Files go straight to object storage through presigned URLs and are scanned with ClamAV in a background job.",
    },
  ],
  engineeringDecisions: [
    {
      title: "Bounded contexts with CQRS",
      decision: "Split expenses, payroll and financial periods into separate contexts, each with its own commands and queries.",
    },
    {
      title: "Outbox and inbox instead of direct publishing",
      decision: "Make every cross-context event part of the transaction that caused it, and make every consumer idempotent.",
    },
    {
      title: "Encrypt sensitive fields, not the whole database",
      decision: "Use envelope encryption on salary line items so the rest of the data stays queryable.",
    },
  ],
  testing: {
    summary: "75 Jest spec files across unit, integration and end-to-end tests.",
  },
  deployment: {
    summary: "Single-server deployment through CI.",
    items: [
      "CI for build, lint and tests, and an SSH-based deploy workflow",
      "Production Docker Compose with Caddy and Prometheus",
      "Backup and restore scripts",
    ],
  },
  limitations: ["Bank-statement and PDF import adapters are designed but not built yet; CSV is the only import today."],
  confidentialityNotes:
    "This is my employer's system. The code is private, so this page describes the architecture without code, screenshots or business rules.",
};
