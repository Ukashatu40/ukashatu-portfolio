import type { Project } from "@/types/project";

/** No public repository yet, so no code links. */
export const kycAmlOrchestrator: Project = {
  slug: "kyc-aml-orchestrator",
  title: "KYC / AML Verification Orchestrator",
  shortDescription:
    "Runs identity and anti-money-laundering checks across several vendors through configurable workflows, with per-vendor circuit breakers.",
  fullDescription: [
    "A backend that orchestrates know-your-customer (KYC) and anti-money-laundering (AML) checks: document retrieval, central KYC records, video KYC and AML screening, each from a different vendor.",
    "Workflows for each KYC tier are defined in YAML, documents are stored encrypted, and every state change goes into an append-only, hash-chained audit trail. A data-erasure workflow follows India's Digital Personal Data Protection Act while respecting legal holds.",
  ],
  kind: "Backend",
  primaryCategory: "fintech",
  categories: ["fintech", "backend"],
  featured: false,
  order: 6,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Built during my internship at Zetheta Algorithms. The repository isn't public yet.",
  role: "Sole author",
  screenshots: [],

  technologies: ["typescript", "nestjs", "postgresql", "prisma", "redis", "fastify", "jest"],
  programmingLanguages: ["typescript"],
  frameworks: ["nestjs", "fastify"],
  databases: ["postgresql", "prisma", "redis"],
  infrastructure: ["docker"],
  developerTools: ["jest", "jwt"],

  engineeringConcepts: [
    "hexagonal architecture",
    "workflow engine",
    "per-vendor circuit breakers",
    "envelope encryption",
    "event-sourced audit",
    "data erasure",
    "risk scoring",
  ],
  keyFeatures: [
    "Tiered KYC workflows defined in YAML",
    "Vendor integrations behind ports and adapters, including SOAP vendors",
    "A verification state machine and risk scoring",
    "Encrypted document storage",
    "Data erasure with legal-hold checks",
  ],
  problem:
    "Identity checks depend on several outside vendors that are slow, fail independently and change over time, while the documents involved are among the most sensitive data a company holds.",
  solution:
    "The domain talks to vendors only through ports, each vendor adapter has its own circuit breaker and retry policy, tiers are configuration rather than code, and documents are encrypted with per-document keys.",
  architecture: {
    summary:
      "Architecture: the KYC API passes requests to a YAML-driven workflow engine, which calls vendors through ports with a circuit breaker each; vendor webhooks are verified on the way in, and every state change is appended to a hash-chained audit trail.",
    caption: "Figure 2. A verification from request to vendor.",
    description: [
      "The workflow engine has no vendor- or tier-specific logic: minimum, full and enhanced due-diligence tiers are YAML files it loads and validates. Vendors sit behind port interfaces, so the domain never depends on a vendor's API.",
    ],
    flow: [
      { id: "api", kind: "service", title: "KYC API", short: "API", detail: "JWT + roles guard" },
      { id: "workflow", kind: "service", title: "Workflow engine", short: "Workflows", detail: "Tiers defined in YAML" },
      { id: "ports", kind: "service", title: "Vendor ports", short: "Ports", detail: "Hexagonal adapters" },
      { id: "vendors", kind: "external", title: "Verification vendors", short: "Vendors", detail: "Records, video, AML" },
    ],
    branches: [
      {
        from: "api",
        via: "async",
        direction: "in",
        node: { id: "webhooks", kind: "external", title: "Vendor webhooks", short: "Webhooks", detail: "HMAC-verified" },
      },
      { from: "workflow", via: "sync", node: { id: "audit", kind: "store", title: "Audit trail", detail: "Append-only, chained" } },
      { from: "ports", via: "sync", node: { id: "breakers", kind: "service", title: "Circuit breakers", short: "Breakers", detail: "One per vendor" } },
    ],
    preview: ["workflow", "ports", "vendors"],
  },
  challenges: [
    {
      title: "One slow vendor can't stall the rest",
      problem: "Vendors fail independently, and some are slow even when healthy.",
      approach:
        "Every vendor adapter has its own circuit breaker with separately tuned thresholds, plus retries with backoff and jitter.",
    },
    {
      title: "Documents protected by their own keys",
      problem: "A single encryption key for every document would expose all of them if it leaked.",
      approach: "Each document is encrypted with AES-256-GCM under its own data key, which is wrapped by a master key in a key-management port.",
    },
    {
      title: "An audit trail regulators can rely on",
      problem: "Every decision about a customer has to be reconstructable later, and the record must not be editable.",
      approach: "State changes are stored as audit events in a hash-chained table that a migration makes append-only.",
    },
    {
      title: "Erasure that respects the law",
      problem: "A customer can ask for their data to be deleted, but anti-money-laundering rules may require keeping some of it.",
      approach:
        "Erasure evaluates active legal holds first and splits data into what must be retained and what can be erased.",
    },
  ],
  engineeringDecisions: [
    { title: "Hexagonal architecture", decision: "Use ports and adapters instead of layers, so vendors can be swapped without touching the domain.", reference: { label: "ADR-001" } },
    { title: "Event-sourced audit trail", decision: "Record every meaningful state change as an audit event rather than keeping a CRUD audit table.", reference: { label: "ADR-002" } },
    { title: "Envelope encryption", decision: "Encrypt each document with its own key, wrapped by a key-management key.", reference: { label: "ADR-003" } },
    { title: "Workflows as YAML", decision: "Keep tier definitions in validated YAML files rather than in the database or in code.", reference: { label: "ADR-004" } },
    { title: "A circuit breaker per vendor", decision: "Give each vendor adapter its own breaker with tunable thresholds instead of one global retry policy.", reference: { label: "ADR-005" } },
  ],
  testing: { summary: "62 Jest spec files: unit, contract, integration scenarios and end-to-end." },
  deployment: { summary: "Docker Compose with PostgreSQL and Redis for local development." },
  limitations: [
    "The key-management service is simulated locally behind the same interface a cloud key-management service would use.",
  ],
};
