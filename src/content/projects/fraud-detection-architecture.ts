import type { Project } from "@/types/project";

const repo = "https://github.com/Ukashatu40/SWE-2C_FraudDetection_UkashatuAbdullahi";
const file = (path: string) => ({ path, url: `${repo}/blob/main/${path}` });
const adr = (name: string) => `${repo}/blob/main/docs/adr/${name}`;

/** Design phase only: nothing is implemented, and the page says so. */
export const fraudDetectionArchitecture: Project = {
  slug: "fraud-detection-architecture",
  title: "Real-Time Fraud Detection Architecture",
  shortDescription:
    "The architecture for a real-time fraud-detection platform: twelve services, Protobuf event schemas and gRPC contracts.",
  fullDescription: [
    "The design for a platform that scores payment transactions for fraud in real time. It starts from event storming and bounded contexts, splits the system into twelve services, and sets a latency budget for the decision path.",
    "The repository holds C4 diagrams, architecture decision records, the Kafka topic layout, Protobuf event schemas with Schema Registry configuration, gRPC contracts, and Python scripts for sizing and latency simulation.",
  ],
  kind: "System design",
  primaryCategory: "backend",
  categories: ["backend", "fintech"],
  featured: false,
  order: 10,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Being designed during my internship at Zetheta Algorithms.",
  role: "Sole author",
  status: "in-progress",
  screenshots: [],

  repositoryUrl: repo,

  technologies: ["kafka", "protobuf", "grpc", "python"],
  programmingLanguages: ["python"],
  frameworks: ["grpc"],
  databases: [],
  messaging: ["kafka", "protobuf"],
  infrastructure: [],
  developerTools: [],

  engineeringConcepts: [
    "event storming",
    "c4 model",
    "bounded contexts",
    "schema registry",
    "transactional outbox",
    "idempotent consumers",
    "latency budget",
  ],
  keyFeatures: [
    "Event storming and bounded contexts",
    "C4 diagrams at system, container and component level",
    "Kafka topic layout, dead-letter strategy and Protobuf schemas",
    "gRPC service contracts",
    "Sizing and latency-simulation scripts",
  ],
  problem:
    "A fraud decision has to arrive inside a tight latency budget, even though it combines rules, anomaly detection and graph analysis that each take their own time.",
  solution:
    "Risk scoring owns the decision path: it calls the rule engine, anomaly detection and graph analysis in parallel, each with its own deadline, and falls back to rules when one doesn't answer in time.",
  architecture: {
    summary:
      "Architecture (planned): transactions enter through ingestion, risk scoring calls the rule engine, anomaly detection and graph analysis in parallel with deadlines, and decisions are published as Protobuf events on Kafka.",
    caption: "Figure 2. The planned decision path.",
    description: [
      "Events are Protobuf messages registered in a Schema Registry. Producers use a transactional outbox with an idempotent producer; consumers are idempotent, keyed by event ID, so delivery is at least once without double processing.",
    ],
    flow: [
      { id: "ingestion", kind: "service", title: "Transaction ingestion", short: "Ingestion", detail: "Enriches transactions" },
      { id: "scoring", kind: "service", title: "Risk scoring", short: "Scoring", detail: "Parallel, with deadlines" },
      { id: "events", kind: "queue", title: "Decision events", short: "Events", detail: "Protobuf on Kafka", via: "async" },
    ],
    branches: [
      { from: "scoring", via: "sync", node: { id: "detectors", kind: "service", title: "Rules, anomaly, graph", short: "Detectors", detail: "Called in parallel" } },
    ],
  },
  challenges: [
    {
      title: "Schemas that can evolve safely",
      problem: "Services built and deployed separately must keep understanding each other's events.",
      approach:
        "Every event is a Protobuf message in a Schema Registry with transitive compatibility rules, and production schemas are registered only by CI.",
      evidence: [file("api-specs/protobuf/fraud/events/v1/envelope.proto"), file("configs/kafka/schema-compatibility.yaml")],
    },
  ],
  engineeringDecisions: [
    {
      title: "Twelve services",
      decision: "Split the platform into twelve services, with card management as a module of case management behind an anti-corruption layer.",
      reference: { label: "ADR-002", url: adr("ADR-002-service-decomposition.md") },
    },
    {
      title: "Risk scoring orchestrates the decision",
      decision: "Risk scoring calls the detectors in parallel, each with its own deadline, and applies fallback rules when one is late.",
      reference: { label: "ADR-004", url: adr("ADR-004-critical-path-orchestration.md") },
    },
    {
      title: "Event format and delivery",
      decision: "Protobuf events in a Schema Registry; outbox plus idempotent producer; at-least-once delivery to idempotent consumers.",
      reference: { label: "ADR-005", url: adr("ADR-005-event-format-and-delivery.md") },
    },
  ],
  limitations: ["This is the design phase: there's no implementation yet."],
};
