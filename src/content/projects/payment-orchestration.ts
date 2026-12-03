import type { Project } from "@/types/project";

const repo = "https://github.com/Ukashatu40/payment-orchestration-engine";
const file = (path: string) => ({ path, url: `${repo}/blob/main/${path}` });
const adr = (name: string) => `${repo}/blob/main/docs/adr/${name}`;

export const paymentOrchestration: Project = {
  slug: "payment-orchestration-engine",
  title: "Payment Orchestration Engine",
  shortDescription:
    "Routes payments across eight gateway adapters with failover, idempotent requests and signature-checked webhooks.",
  fullDescription: [
    "A payment orchestration layer that sits between merchants and payment gateways. It routes each payment to a gateway ranked by recent success rate and latency, fails over when a gateway is down, and handles webhooks, refunds and scheduled reconciliation.",
    "Two Next.js apps in a Turborepo sit on top: an operations console and a merchant portal.",
  ],
  kind: "Backend + ops and merchant portals",
  primaryCategory: "fintech",
  categories: ["fintech", "backend", "full-stack"],
  featured: true,
  order: 2,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Built during my internship at Zetheta Algorithms.",
  role: "Sole author",
  screenshots: [],
  relatedProjects: [{ slug: "payment-ops-and-merchant-portals", label: "Its ops console and merchant portal" }],

  repositoryUrl: repo,
  relatedRepositories: [
    { label: "Ops and merchant portals", url: "https://github.com/Ukashatu40/payment-orchestration-frontend" },
  ],
  liveUrl: "https://ops-psi-neon.vercel.app",
  liveNote: "The live link is the operations console. It needs a sign-in, and there's no public demo account.",

  technologies: ["typescript", "nestjs", "postgresql", "typeorm", "nextjs", "fastify", "turborepo", "docker"],
  programmingLanguages: ["typescript", "sql"],
  frameworks: ["nestjs", "fastify", "nextjs", "react", "tanstack-query"],
  databases: ["postgresql", "typeorm"],
  infrastructure: ["docker", "render", "vercel"],
  developerTools: ["turborepo", "zod", "jwt", "jest", "playwright"],
  integrations: ["paystack", "stripe"],

  engineeringConcepts: [
    "idempotency",
    "state machine",
    "webhook signatures",
    "row locking",
    "weighted routing",
    "circuit breaker",
    "reconciliation",
  ],
  keyFeatures: [
    "Eight gateway adapters: Paystack, Flutterwave, Interswitch and Opay call real APIs; Stripe, Razorpay, PayU and UPI are simulated",
    "Routing weighted by each gateway's success rate and latency, with failover",
    "Refunds and scheduled reconciliation",
    "Webhook retry queue with replay from the dead-letter list",
    "Cookie-based JWT sessions with refresh rotation, a CSRF guard and an audit log of user actions",
  ],
  problem:
    "A payment can be submitted twice, a gateway can time out mid-charge, and a webhook can arrive before the API call returns, or be replayed by an attacker. None of these may charge a customer twice or leave a payment in the wrong state.",
  solution:
    "Requests are made idempotent at the database, payment state only moves through a locked state machine with a logged history, webhooks are verified before they are trusted, and every failure case has its own named test.",
  architecture: {
    summary:
      "Architecture: a payment request passes an idempotency guard and the transaction state machine, the gateway router picks a gateway, the gateway's webhook is verified and queued, and state lives in PostgreSQL.",
    caption: "Figure 2. One payment through the engine.",
    description: [
      "The idempotency guard serialises requests with the same key using an advisory lock and compares request hashes, so retries are safe. The state machine locks the transaction row for every transition and records each one in an immutable state log.",
      "The router scores gateways by recent success rate and latency and skips any whose circuit breaker is open. Webhooks are verified with each provider's signature scheme before they enter a database-backed retry queue.",
    ],
    flow: [
      { id: "request", kind: "ui", title: "Payment request", short: "Request", detail: "Idempotency-Key header", detailIsCode: true },
      { id: "guard", kind: "service", title: "Idempotency guard", short: "Idempotency", detail: "Advisory lock + hash" },
      { id: "state", kind: "service", title: "Transaction state machine", short: "State machine", detail: "Row lock, logged moves" },
      { id: "router", kind: "service", title: "Gateway router", short: "Router", detail: "Success rate + latency" },
      { id: "gateway", kind: "external", title: "Payment gateway", short: "Gateway", detail: "1 of 8 adapters" },
      { id: "verifier", kind: "service", title: "Webhook verifier", short: "Verifier", detail: "HMAC, constant-time", via: "async" },
      { id: "queue", kind: "queue", title: "Webhook queue", short: "Queue", detail: "Retry, replay, dedupe" },
    ],
    branches: [
      { from: "state", via: "sync", node: { id: "db", kind: "store", title: "PostgreSQL", detail: "State log" } },
      { from: "router", via: "sync", node: { id: "breaker", kind: "service", title: "Circuit breaker", short: "Breaker", detail: "One per gateway" } },
    ],
    preview: ["guard", "state", "router"],
  },
  challenges: [
    {
      title: "Duplicate submissions",
      problem: "A double click or a client retry must not create a second charge.",
      approach:
        "The guard takes pg_advisory_xact_lock on a hash of the idempotency key, compares the request hash, and inserts with ON CONFLICT, so concurrent duplicates resolve to one transaction.",
      evidence: [file("src/modules/idempotency/idempotency.service.ts")],
    },
    {
      title: "Payment state stays valid",
      problem: "Two events racing to move the same payment could leave it in an impossible state.",
      approach:
        "Transitions are defined in one map, applied under a pessimistic write lock on the transaction row, and appended to an immutable state log.",
      evidence: [
        file("src/modules/transactions/state-machine/state-transitions.map.ts"),
        file("src/modules/transactions/state-machine/transaction-state-machine.service.ts"),
      ],
    },
    {
      title: "Webhooks are trusted only after verification",
      problem: "Anyone can post to a webhook URL, and a valid webhook can be replayed.",
      approach:
        "Each provider's scheme is checked (Stripe's timestamped signature, Razorpay, and Paystack's HMAC-SHA512) with a constant-time comparison. Processed event IDs are recorded so a replay is ignored.",
      evidence: [file("src/modules/webhooks/verification/webhook-signature.service.ts")],
    },
    {
      title: "Routing around failing gateways",
      problem: "A gateway that is down or slow shouldn't keep receiving payments.",
      approach:
        "The router ranks gateways by success rate and latency, records every score for audit, and skips gateways whose circuit breaker is open.",
      evidence: [
        file("src/modules/gateways/router/gateway-router.service.ts"),
        file("src/modules/gateways/circuit-breaker/circuit-breaker.service.ts"),
      ],
    },
    {
      title: "Books that match the gateways",
      problem: "Internal records and gateway settlements can drift apart.",
      approach: "A scheduled reconciliation job compares them and surfaces mismatches.",
      evidence: [file("src/modules/reconciliation/reconciliation.scheduler.ts")],
    },
  ],
  engineeringDecisions: [
    {
      title: "Amounts as integers in the smallest unit",
      decision:
        "Store every amount as BIGINT in the currency's smallest unit (paise, cents, kobo) and only divide for display.",
      reference: { label: "ADR-002", url: adr("ADR-002-financial-amounts.md") },
    },
    {
      title: "Explicit locking",
      decision: "Advisory locks for idempotency keys and pessimistic row locks for state transitions.",
      reference: { label: "ADR-003", url: adr("ADR-003-locking-strategy.md") },
    },
    {
      title: "Real HTTP adapters beside the mocks",
      decision:
        "Paystack, Flutterwave, Interswitch and Opay get real HTTP adapters, kept as siblings of the mock adapters rather than subclasses, and read their configuration per call so a rotated key is never stale.",
      reference: { label: "ADR-004", url: adr("ADR-004-real-http-gateway-integration.md") },
    },
  ],
  testing: {
    summary: "39 Jest files in the backend and 6 in the portals.",
    items: [
      "17 named failure scenarios, from a gateway timeout and a duplicate webhook to a concurrent race, a webhook replay attack and state-machine corruption",
      "21 unit test files and 1 end-to-end test",
      "Portals: unit tests and Playwright",
    ],
  },
  deployment: {
    summary: "Containerised, with a separate compose file for tests.",
    items: [
      "Dockerfile, Docker Compose and a test compose file",
      "A Render blueprint for the API",
      "The portals run their own CI and are deployed on Vercel",
    ],
  },
  limitations: [
    "Four of the eight adapters (Stripe, Razorpay, PayU and UPI) are simulations driven by test headers; only Paystack, Flutterwave, Interswitch and Opay make real HTTP calls.",
    "Circuit-breaker state is held in memory, so each running instance trips on its own.",
  ],
};
