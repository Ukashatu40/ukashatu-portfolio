import type { Project } from "@/types/project";

/** No public repository yet, so no code links. Design targets are not presented as results. */
export const highThroughputPayments: Project = {
  slug: "high-throughput-payments-architecture",
  title: "High-Throughput Payments Architecture",
  shortDescription:
    "A system design for a sharded payments platform, with a runnable prototype of its outbox, saga and consistent-hashing pieces.",
  fullDescription: [
    "A system design for a payments platform built to scale horizontally: fifteen design documents, eight architecture decision records, the database schema, a failure-mode analysis and capacity planning.",
    "Alongside the design is a runnable prototype in TypeScript that implements the core mechanisms against four sharded PostgreSQL instances, with Kafka, tracing and dashboards in a single Docker Compose setup.",
  ],
  kind: "System design + prototype",
  primaryCategory: "backend",
  categories: ["backend", "fintech", "infrastructure"],
  featured: false,
  order: 7,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Designed during my internship at Zetheta Algorithms. The repository isn't public yet.",
  role: "Sole author",
  screenshots: [],
  relatedProjects: [{ slug: "payscale-console-and-peak-load", label: "Its console and the Peak Load game" }],

  technologies: ["typescript", "fastify", "postgresql", "kafka", "redis", "haproxy", "jaeger", "k6"],
  programmingLanguages: ["typescript", "sql"],
  frameworks: ["nodejs", "fastify"],
  databases: ["postgresql", "pgbouncer", "redis"],
  messaging: ["kafka"],
  infrastructure: ["docker", "haproxy", "opentelemetry", "jaeger", "prometheus", "grafana", "caddy"],
  developerTools: ["jwt", "k6"],

  engineeringConcepts: [
    "sharding",
    "consistent hashing",
    "transactional outbox",
    "saga orchestration",
    "optimistic locking",
    "idempotency keys",
    "chaos testing",
    "capacity planning",
  ],
  keyFeatures: [
    "Fifteen design documents and eight architecture decision records",
    "Database schema, failure-mode analysis and capacity planning",
    "Prototype services for payments, reconciliation, settlement and audit",
    "Chaos scripts that break parts of the running system on purpose",
    "Two frontends: a wallet and operations console, and Peak Load, a game that drives the real system",
  ],
  problem:
    "A payments platform that has to grow by adding machines can't rely on one database, so it has to keep money consistent across shards and services without distributed transactions.",
  solution:
    "Accounts are spread over shards with a consistent-hash ring, multi-step payments run as sagas with compensating steps, and events leave each shard through a transactional outbox.",
  architecture: {
    summary:
      "Architecture: HAProxy balances traffic to the payments API, a shard router picks a PostgreSQL shard by consistent hashing, an outbox relay publishes committed events to Kafka, and a saga orchestrator coordinates multi-step payments.",
    caption: "Figure 2. The prototype's write path.",
    description: [
      "Each payment is routed to the shard that owns its account using a hash ring with virtual nodes. Writes use optimistic locking on a version column and idempotency keys with a request hash.",
      "An outbox relay reads committed events from each shard and publishes them to Kafka, where reconciliation, settlement and audit services consume them.",
    ],
    flow: [
      { id: "lb", kind: "service", title: "HAProxy", detail: "Load balancer" },
      { id: "api", kind: "service", title: "Payments API", short: "API", detail: "Fastify, JWT" },
      { id: "router", kind: "service", title: "Shard router", short: "Router", detail: "Consistent-hash ring" },
      { id: "shards", kind: "store", title: "PostgreSQL shards", short: "Shards", detail: "4 shards, PgBouncer" },
      { id: "relay", kind: "service", title: "Outbox relay", short: "Outbox", detail: "Committed events only" },
      { id: "kafka", kind: "queue", title: "Kafka", detail: "To downstream services", via: "async" },
    ],
    branches: [
      { from: "api", via: "sync", node: { id: "saga", kind: "service", title: "Saga orchestrator", short: "Sagas", detail: "Compensating steps" } },
      { from: "kafka", via: "async", node: { id: "consumers", kind: "service", title: "Settlement, audit", short: "Consumers", detail: "Plus reconciliation" } },
    ],
    preview: ["router", "shards", "relay"],
  },
  challenges: [
    {
      title: "Events that match committed data",
      problem: "A service that writes to its database and then publishes to Kafka can crash between the two.",
      approach: "Events are written to an outbox table in the same transaction and published by a relay.",
    },
    {
      title: "Payments that span services",
      problem: "A payment touching several services can't use one database transaction.",
      approach: "An orchestrator runs each payment as a saga and runs compensating steps when a later step fails.",
    },
    {
      title: "Even load across shards",
      problem: "Adding or removing a shard shouldn't move most of the data.",
      approach: "A consistent-hash ring with virtual nodes decides which shard owns each account.",
    },
    {
      title: "Lost updates under concurrency",
      problem: "Two writers updating the same row can overwrite each other.",
      approach: "Updates carry a version and only apply when the version still matches.",
    },
  ],
  engineeringDecisions: [],
  testing: {
    summary: "1 unit and 6 integration test files on Node's built-in test runner.",
    items: ["k6 load-test scripts", "Chaos scripts for failure experiments"],
  },
  deployment: {
    summary: "About 25 services in one Docker Compose setup, plus deployment scripts for a single cloud VM behind Caddy.",
  },
  limitations: ["Throughput figures in the design are capacity-planning targets, not measured results."],
};
