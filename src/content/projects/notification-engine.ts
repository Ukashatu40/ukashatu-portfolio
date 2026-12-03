import type { Project } from "@/types/project";

const repo = "https://github.com/Ukashatu40/event-driven-notification-engine";
const file = (path: string) => ({ path, url: `${repo}/blob/main/${path}` });
const adr = (name: string) => `${repo}/blob/main/docs/adr/${name}`;

export const notificationEngine: Project = {
  slug: "event-driven-notification-engine",
  title: "Event-Driven Notification Engine",
  shortDescription:
    "Turns financial events into SMS, email, push, WhatsApp and in-app messages, with retries, dead-letter queues and consent rules.",
  fullDescription: [
    "A notification platform for financial events. It ingests events from Kafka, decides what each user should receive, and delivers over SMS, email, push, WhatsApp and in-app channels through RabbitMQ.",
    "It enforces India's TRAI Do-Not-Disturb registry, user consent, frequency caps, quiet hours and digests, and a React web app shows notifications in real time over Socket.IO.",
  ],
  kind: "Backend + web app",
  primaryCategory: "backend",
  categories: ["backend", "full-stack", "infrastructure"],
  featured: true,
  order: 3,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Built during my internship at Zetheta Algorithms.",
  role: "Sole author",
  screenshots: [],
  relatedProjects: [{ slug: "zare-notification-console", label: "Its notification console" }],

  repositoryUrl: repo,
  relatedRepositories: [{ label: "Web app", url: "https://github.com/Ukashatu40/zare-notification-frontend" }],
  liveUrl: "https://zare-notification-frontend.vercel.app",
  liveNote: "The live link is the web app.",

  technologies: ["typescript", "nestjs", "kafka", "rabbitmq", "postgresql", "redis", "react", "prometheus"],
  programmingLanguages: ["typescript"],
  frameworks: ["nestjs", "fastify", "socket-io", "react", "vite", "i18next"],
  databases: ["postgresql", "prisma", "redis"],
  messaging: ["kafka", "rabbitmq"],
  infrastructure: ["docker", "github-actions", "opentelemetry", "prometheus", "grafana", "render", "vercel"],
  developerTools: ["jwt", "jest"],

  engineeringConcepts: [
    "dead-letter queues",
    "backoff with jitter",
    "provider failover",
    "circuit breaker",
    "sliding-window rate limit",
    "consent at dispatch",
    "pii encryption",
  ],
  keyFeatures: [
    "Delivery over SMS, email, push, WhatsApp and in-app",
    "Do-Not-Disturb, consent, frequency caps and quiet hours",
    "Digests that bundle held notifications into one message",
    "Primary and fallback provider per channel",
    "Delivery reports from providers, verified before they are trusted",
    "Real-time in-app notifications over Socket.IO",
  ],
  problem:
    "Notifications about money have to arrive, arrive once, and only when the user has agreed to them. Providers fail, events arrive in bursts, and the rules about who may be messaged can change between routing a message and sending it.",
  solution:
    "Kafka absorbs incoming events; RabbitMQ gives each channel its own queue and dead-letter queue. Delivery retries with exponential backoff and jitter, falls back to a second provider, and stops calling a provider whose circuit breaker is open. Consent and Do-Not-Disturb are checked at the moment of sending.",
  architecture: {
    summary:
      "Architecture: event producers publish to Kafka; the notification engine applies consent, Do-Not-Disturb and caps, stores state in PostgreSQL and routes to RabbitMQ; delivery workers send through providers, which report back over signed webhooks.",
    caption: "Figure 2. From financial event to delivered message.",
    description: [
      "Kafka is the ingestion bus, with an idempotent producer and a dead-letter topic. The engine turns events into notifications, each with its own state machine, and routes them to a RabbitMQ queue per channel.",
      "Workers deliver with retries and fallback providers. Redis backs a sliding-window rate limiter; if Redis is down, limits fall back to an in-memory approximation instead of failing. Prometheus, Grafana and OpenTelemetry cover the running system.",
    ],
    flow: [
      { id: "producers", kind: "external", title: "Event producers", short: "Events", detail: "Financial events" },
      { id: "kafka", kind: "queue", title: "Kafka", detail: "Idempotent producer, DLQ" },
      { id: "engine", kind: "service", title: "Notification engine", short: "Engine", detail: "Consent, DND, caps" },
      { id: "rabbit", kind: "queue", title: "RabbitMQ", detail: "Queue + DLQ per channel" },
      { id: "workers", kind: "service", title: "Delivery workers", short: "Workers", detail: "Backoff + jitter, breaker" },
      { id: "providers", kind: "external", title: "Channel providers", short: "Providers", detail: "Primary + fallback" },
    ],
    branches: [
      { from: "engine", via: "sync", node: { id: "db", kind: "store", title: "PostgreSQL", detail: "Partitioned tables" } },
      {
        from: "providers",
        via: "async",
        node: { id: "dlr", kind: "service", title: "Delivery reports", short: "Reports", detail: "HMAC-verified" },
      },
    ],
    preview: ["kafka", "engine", "rabbit"],
  },
  challenges: [
    {
      title: "Retries that don't stampede",
      problem: "When a provider fails, retrying everything at once makes it worse, and some messages will never succeed.",
      approach:
        "Retries use exponential backoff with jitter; after the last attempt a message goes to the channel's dead-letter queue with its failure class recorded.",
      evidence: [file("src/delivery/retry/retry-worker.service.ts")],
    },
    {
      title: "Failing providers are taken out of rotation",
      problem: "A provider that is down should stop receiving calls until it recovers.",
      approach:
        "A circuit breaker with closed, open and half-open states guards each provider, and delivery falls back from the primary to a secondary provider.",
      evidence: [file("src/delivery/circuit-breaker/circuit-breaker.service.ts"), file("src/delivery/delivery.service.ts")],
    },
    {
      title: "Delivery reports can't be forged",
      problem: "Delivery-report webhooks change a notification's state, so they must come from the provider.",
      approach: "Reports are verified with HMAC-SHA256 or SHA-1, depending on the provider, using a constant-time comparison.",
      evidence: [file("src/delivery/webhooks/webhook-dlr.controller.ts")],
    },
    {
      title: "Rate limits that survive restarts",
      problem: "Per-user limits must hold across instances, and an outage in Redis shouldn't stop all sending.",
      approach:
        "A Redis-backed sliding-window limiter, which fails open to a local in-memory approximation when Redis is unavailable.",
      evidence: [file("src/api/throttler/redis-sliding-window.storage.ts")],
    },
    {
      title: "Personal data stays protected",
      problem: "Phone numbers and emails pass through logs and storage.",
      approach:
        "Personal data is encrypted with AES-256-GCM, found again through a blind index rather than by decrypting, and masked in logs.",
      evidence: [file("src/shared/utils/pii-masker.util.ts")],
    },
  ],
  engineeringDecisions: [
    {
      title: "Kafka for ingestion, RabbitMQ for delivery",
      decision: "Use Kafka as the event bus for ingestion and RabbitMQ for routing messages to channel workers.",
      reference: { label: "ADR-002", url: adr("002-kafka-over-rabbitmq-for-ingestion.md") },
    },
    {
      title: "Redis failures fail open",
      decision: "If Redis is unavailable, fall back to a local in-memory approximation instead of rejecting traffic.",
      reference: { label: "ADR-003", url: adr("003-redis-fail-open-strategy.md") },
    },
    {
      title: "Do-Not-Disturb is checked at dispatch",
      decision: "Check DND status immediately before an SMS is sent, not when it is routed, because it can change in between.",
      reference: { label: "ADR-004", url: adr("004-dnd-check-at-dispatch-not-routing.md") },
    },
    {
      title: "Consent is append-only",
      decision:
        "A database trigger refuses updates and deletes on consent records, withdrawal is a new row, and consent is checked at dispatch.",
      reference: { label: "ADR-006", url: adr("006-consent-enforced-at-dispatch.md") },
    },
    {
      title: "Digests are ordinary notifications",
      decision:
        "A digest goes through the same pipeline (state machine, queue, retry, dead-letter queue) as any other notification, so it is observable and recoverable.",
      reference: { label: "ADR-007", url: adr("007-digest-aggregation.md") },
    },
  ],
  testing: {
    summary: "61 Jest test files, mostly unit tests.",
    items: ["2 integration tests, 1 end-to-end test and 3 load tests", "CI runs lint and build, tests, a security scan and an alert-rules check"],
  },
  deployment: {
    summary: "One Docker Compose file runs the whole system locally.",
    items: [
      "Ten services, including Kafka, ZooKeeper, RabbitMQ, Redis, PostgreSQL, Prometheus and Grafana",
      "A separate compose file for tests",
      "A Render blueprint for the API; the web app is deployed on Vercel",
    ],
  },
  limitations: [
    "There's no transactional outbox yet, so writing to the database and publishing an event aren't one atomic step.",
  ],
};
