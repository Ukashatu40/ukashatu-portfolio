import type { SystemDiagram } from "@/types/diagram";

/**
 * Figure 1: one payment through the Payment Orchestration Engine.
 * Every node and label is verified against the project source
 * (docs/project-inventory.md §1.2): the idempotency interceptor requires an
 * `Idempotency-Key` header, the guard takes an advisory lock and hashes the request,
 * the state machine takes a row lock and logs transitions, the router ranks gateways
 * by success rate and latency, webhooks are verified with a constant-time HMAC
 * comparison and stored in a database-backed queue with retries and replay.
 * It depicts this one system only — never join it to another project's drawing.
 */
export const paymentOrchestrationDiagram: SystemDiagram = {
  id: "payment-orchestration",
  summary:
    "Architecture of a payment: request with an idempotency key, idempotency guard, transaction state machine, gateway router, Paystack, webhook signature check, webhook queue.",
  caption: "Figure 1. One payment through the Payment Orchestration Engine.",
  nodes: [
    { id: "request", kind: "ui", title: "Payment request", detail: "Idempotency-Key header", detailIsCode: true },
    { id: "guard", kind: "service", title: "Idempotency guard", detail: "Advisory lock and request hash" },
    { id: "state", kind: "service", title: "Transaction state machine", detail: "Row locked, transition logged" },
    { id: "router", kind: "service", title: "Gateway router", detail: "Ranked by success rate and latency" },
    { id: "provider", kind: "external", title: "Paystack", detail: "1 of 8 adapters" },
    { id: "verifier", kind: "service", title: "Webhook verifier", detail: "HMAC, constant-time compare" },
    { id: "queue", kind: "queue", title: "Webhook queue", detail: "Retries, replay, deduplication" },
  ],
  edges: [
    { id: "e1", from: "request", to: "guard", kind: "sync" },
    { id: "e2", from: "guard", to: "state", kind: "sync" },
    { id: "e3", from: "state", to: "router", kind: "sync" },
    { id: "e4", from: "router", to: "provider", kind: "sync" },
    { id: "e5", from: "provider", to: "verifier", kind: "async" },
    { id: "e6", from: "verifier", to: "queue", kind: "sync" },
  ],
  trace: ["e1", "e2", "e3", "e4", "e5", "e6"],
  layouts: {
    narrow: {
      width: 320,
      height: 536,
      nodes: {
        request: { x: 0, y: 0, width: 320, height: 56 },
        guard: { x: 0, y: 80, width: 320, height: 56 },
        state: { x: 0, y: 160, width: 320, height: 56 },
        router: { x: 0, y: 240, width: 320, height: 56 },
        provider: { x: 32, y: 320, width: 256, height: 56 },
        verifier: { x: 0, y: 400, width: 320, height: 56 },
        queue: { x: 0, y: 480, width: 320, height: 56 },
      },
      edges: {
        e1: "M160 56 V80",
        e2: "M160 136 V160",
        e3: "M160 216 V240",
        e4: "M160 296 V320",
        e5: "M160 376 V400",
        e6: "M160 456 V480",
      },
    },
    wide: {
      width: 460,
      height: 476,
      nodes: {
        request: { x: 0, y: 0, width: 290, height: 56 },
        guard: { x: 0, y: 84, width: 290, height: 56 },
        state: { x: 0, y: 168, width: 290, height: 56 },
        router: { x: 0, y: 252, width: 290, height: 56 },
        provider: { x: 330, y: 252, width: 130, height: 56 },
        verifier: { x: 0, y: 336, width: 290, height: 56 },
        queue: { x: 0, y: 420, width: 290, height: 56 },
      },
      edges: {
        e1: "M145 56 V84",
        e2: "M145 140 V168",
        e3: "M145 224 V252",
        e4: "M290 280 H330",
        e5: "M395 308 V364 H290",
        e6: "M145 392 V420",
      },
    },
  },
};
