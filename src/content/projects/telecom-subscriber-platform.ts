import type { Project } from "@/types/project";

/**
 * Employment work: described at the architecture level only (docs/portfolio-content-plan.md §3).
 * No code links, screenshots, hostnames, IPs, internal product names or customer data.
 */
export const telecomSubscriberPlatform: Project = {
  slug: "telecom-subscriber-platform",
  title: "Telecom Subscriber Platform",
  shortDescription:
    "Business and operations software for an LTE network: SIM provisioning, usage metering, prepaid charging, wallets and a staff desk app.",
  fullDescription: [
    "The business and operations side of Ratel Plus's own LTE network. It provisions SIMs and manages each line's lifecycle, meters usage, rates and charges prepaid calls and SMS, and runs wallets, recharge vouchers and online payments.",
    "Staff use a desk app scoped by role, and subscribers can use USSD and SMS services. The design is recorded in 15 architecture decision records.",
  ],
  kind: "Backend + staff desk app",
  primaryCategory: "backend",
  categories: ["backend", "fintech", "full-stack", "infrastructure"],
  featured: true,
  order: 4,
  year: 2026,
  provenance: "employment",
  provenanceNote: "Built at Ratel Plus, as part of a team.",
  role: "Main author (135 of 186 commits on the main branch)",
  screenshots: [],

  technologies: ["python", "fastapi", "postgresql", "sqlalchemy", "react", "redis", "mongodb", "linux"],
  programmingLanguages: ["python", "typescript", "sql"],
  frameworks: ["fastapi", "pydantic", "react", "vite", "tanstack-query", "tailwindcss"],
  databases: ["postgresql", "sqlalchemy", "alembic", "redis", "mongodb"],
  infrastructure: ["linux", "systemd", "nginx", "github-actions", "open5gs", "kamailio"],
  developerTools: ["pytest", "hypothesis", "schemathesis", "vitest"],
  integrations: ["paystack"],

  engineeringConcepts: [
    "append-only ledger",
    "prepaid charging",
    "role-based access",
    "encryption at rest",
    "contract testing",
    "property-based testing",
    "row locking",
  ],
  keyFeatures: [
    "SIM provisioning and a state machine for each line",
    "Usage metering: an agent spools usage records and the platform ingests them",
    "Prepaid rating and charging for calls and SMS",
    "Wallets, recharge vouchers and online payments",
    "A staff desk app with four roles",
    "USSD and SMS services for subscribers",
  ],
  problem:
    "A mobile operator's money and its network have to agree. Every call and message must be authorised against the subscriber's balance, the balance must never be edited after the fact, and SIM secrets must stay secret even to people with database access.",
  solution:
    "The platform keeps an append-only money ledger enforced by database triggers and authorises prepaid calls and SMS against it directly over HTTP. SIM keys are encrypted at rest, staff access is split by role, and the API contract is fuzz-tested in CI.",
  architecture: {
    summary:
      "Architecture: the staff desk app calls the platform API, which handles provisioning and payments; rating and charging authorises usage against an append-only money ledger in PostgreSQL. Usage metering and payment webhooks feed in from outside.",
    caption: "Figure 2. How usage and payments reach the ledger.",
    description: [
      "One FastAPI application serves the desk app, the network side and the payment provider. It authorises prepaid calls and SMS over HTTP against the ledger it already keeps, rather than through a separate charging server.",
      "Changes to a line are serialised with row locks, so two changes take turns and the second sees the state the first left. The network side runs on Open5GS and a Kamailio IMS, configured alongside the platform.",
    ],
    flow: [
      { id: "desk", kind: "ui", title: "Staff desk app", short: "Desk app", detail: "React, scoped by role" },
      { id: "api", kind: "service", title: "Platform API", short: "API", detail: "FastAPI, 4 staff roles" },
      { id: "rating", kind: "service", title: "Rating and charging", short: "Charging", detail: "Prepaid calls and SMS" },
      { id: "ledger", kind: "store", title: "Money ledger", short: "Ledger", detail: "Append-only, triggers" },
    ],
    branches: [
      {
        from: "api",
        via: "async",
        direction: "in",
        node: { id: "payments", kind: "external", title: "Payment provider", short: "Payments", detail: "Signed webhooks" },
      },
      {
        from: "rating",
        via: "async",
        direction: "in",
        node: { id: "metering", kind: "service", title: "Usage metering", short: "Metering", detail: "Spool, then ingest" },
      },
    ],
    preview: ["api", "rating", "ledger"],
  },
  challenges: [
    {
      title: "The ledger can't be rewritten",
      problem: "Money records must be impossible to edit, even for the table's owner or a database superuser.",
      approach:
        "Row triggers refuse every UPDATE and DELETE on ledger entries and a statement trigger refuses TRUNCATE, each raising an integrity error.",
    },
    {
      title: "SIM secrets stay secret",
      problem: "The keys that authenticate a SIM on the network must not be readable from the database.",
      approach: "SIM keys are encrypted at rest and never returned by the API; the API contract checks enforce that.",
    },
    {
      title: "Credentials are never stored in the clear",
      problem: "Voucher PINs, staff passwords, session tokens and API keys would all be valuable to an attacker.",
      approach:
        "Voucher PINs and staff passwords are hashed with scrypt, session tokens are stored hashed, and API keys are compared in constant time.",
    },
    {
      title: "Concurrent changes to a line",
      problem: "Two staff members changing the same line at once could leave it in a state neither intended.",
      approach:
        "Loading a line for a change takes SELECT … FOR UPDATE and holds it until the transaction ends, so the line's state machine refuses what no longer applies.",
    },
    {
      title: "Scheduled work without a scheduler service",
      problem: "Rating, ledger checks and backups have to run reliably on plain Linux hosts.",
      approach: "They run as systemd timers, alongside an nftables firewall and per-host install scripts.",
    },
  ],
  engineeringDecisions: [
    {
      title: "The ledger is append-only in the database itself",
      decision: "Enforce immutability with triggers that also apply to the owner and superusers, not by convention in code.",
      reference: { label: "ADR 0009" },
    },
    {
      title: "Prepaid usage is authorised by the platform",
      decision:
        "Authorise calls and SMS over HTTP against the ledger the platform already keeps, instead of adding a separate online charging server.",
      reference: { label: "ADR 0013" },
    },
    {
      title: "Access is scoped by role",
      decision:
        "Four roles (customer care, admin, network operations and a read-only auditor), with read permissions split by the kind of record.",
      reference: { label: "ADR 0014" },
    },
    {
      title: "A ratchet on the API contract",
      decision:
        "CI fails if a service exposes a route the OpenAPI contract lacks, or the contract lists one nobody implements, and Schemathesis fuzzes the API against the contract.",
      reference: { label: "ADR 0005" },
    },
    {
      title: "Critical paths need two reviewers",
      decision: "Changes to critical paths are blocked by a status check until two people have reviewed them.",
      reference: { label: "ADR 0004" },
    },
  ],
  testing: {
    summary: "183 pytest files and 14 Vitest files.",
    items: [
      "Schemathesis contract tests against the OpenAPI schema",
      "Hypothesis property-based tests",
      "CI: lint, mypy, unit, contract and MongoDB integration tests, shellcheck, actionlint and the desk app",
      "A security workflow with gitleaks and dependency audits",
    ],
  },
  deployment: {
    summary: "Self-hosted on Linux virtual machines, with no cloud provider.",
    items: ["systemd units and timers", "Nginx", "Per-host install scripts", "An nftables firewall"],
  },
  confidentialityNotes:
    "This is my employer's system. The code is private, so this page describes the architecture without code, screenshots or network details.",
};
