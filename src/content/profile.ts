import type { FocusArea, Principle } from "@/types/content";

/**
 * Profile copy. Every claim here traces to verified evidence in docs/project-inventory.md.
 * Do not add numbers (years, users, volumes) that haven't been verified.
 */

export const hero = {
  headline: "Backend systems where every transaction has to add up.",
  intro:
    "I'm Ukashatu Abdullahi, a full-stack software engineer. I build ledgers, payment engines and event-driven services, and the interfaces people use to run them.",
} as const;

/**
 * Portrait shown in About. Put the file in /public (e.g. public/ukashatu.jpg), then set
 * `photo` to its path, real pixel size and a short description. While it's null, no slot is shown.
 */
export const portrait: { src: string; alt: string; width: number; height: number } | null = {
  src: "/passport_size1.png",
  alt: "Ukashatu Abdullahi",
  width: 670,
  height: 824,
};

export const about = {
  paragraphs: [
    "I'm a full-stack engineer who gravitates to the backend, especially to systems where the data has to be right.",
    "I've built double-entry ledgers with database-enforced immutability, payment orchestration with idempotency and gateway failover, and event-driven notification pipelines on Kafka and RabbitMQ. I work mostly in TypeScript, with NestJS and Next.js, and in Python with FastAPI, on PostgreSQL.",
    "I care about tests, written-down decisions and systems that keep working under concurrency and failure.",
  ],
} as const;

export const principles: readonly Principle[] = [
  {
    title: "Correctness is enforced where the data lives",
    body: "Ledger entries are protected by database triggers, row locks and hash chains, not only by application code that someone could bypass.",
  },
  {
    title: "Failure is designed for, not hoped against",
    body: "Payment flows ship with named failure-scenario tests, and event pipelines retry with backoff before handing off to dead-letter queues.",
  },
  {
    title: "Decisions are written down",
    body: "Architecture decision records sit next to the code in seven of the systems I've built, so the reasoning outlives the conversation.",
  },
];

/**
 * Areas of focus. Each one names the case studies that back it, so the claim can be checked.
 * Wording describes what was built; nothing here is a self-rating.
 */
export const focusAreas: readonly FocusArea[] = [
  {
    title: "Financial correctness",
    body: "Ledgers, payments and reconciliation where every entry has to balance, enforced in the database with triggers, row locks and hash chains.",
    projects: ["double-entry-ledger", "payment-orchestration-engine", "financial-system-of-record", "telecom-subscriber-platform"],
  },
  {
    title: "Event-driven systems",
    body: "Kafka and RabbitMQ pipelines with transactional outboxes, sagas, idempotent consumers and dead-letter queues.",
    projects: ["event-driven-notification-engine", "high-throughput-payments-architecture", "fraud-detection-architecture"],
  },
  {
    title: "Reliability under failure",
    body: "Circuit breakers, retries with backoff, gateway failover, and tests that break the system on purpose to see what holds.",
    projects: ["payment-orchestration-engine", "kyc-aml-orchestrator", "payscale-console-and-peak-load"],
  },
  {
    title: "Security and data protection",
    body: "Signed webhooks, envelope encryption, role-based access, and data erasure that respects legal holds.",
    projects: ["kyc-aml-orchestrator", "event-driven-notification-engine", "telecom-subscriber-platform"],
  },
  {
    title: "Interfaces for operators",
    body: "Consoles that make a backend usable: typed forms, live feeds, audit views and reports for the people running the system.",
    projects: ["ledger-ops-console", "zare-notification-console", "payment-ops-and-merchant-portals"],
  },
];
