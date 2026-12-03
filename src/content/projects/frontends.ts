import type { Project } from "@/types/project";

/**
 * Frontends that run a backend from this catalogue. Each one links back to its backend
 * case study through `relatedProjects`, and the backend links here.
 */

const ledgerRepo = "https://github.com/Ukashatu40/ledger-system-frontend";

export const ledgerOpsConsole: Project = {
  slug: "ledger-ops-console",
  title: "Ledger Ops Console",
  shortDescription:
    "An operations console for the double-entry ledger: post any of its 22 transaction types, browse journals, run FX and reversals, and verify the audit chain.",
  fullDescription: [
    "A web console for the double-entry ledger API. Operators submit any of the ledger's 22 transaction types through typed forms, browse posted journal entries, manage the chart of accounts, run currency conversions and reversals, and verify the hash-chained audit trail.",
    "The browser never talks to the ledger directly: a server-side proxy route holds the API key, so the key never reaches client code and the API never needs cross-origin access.",
  ],
  kind: "Web console",
  primaryCategory: "frontend",
  categories: ["frontend", "fintech"],
  featured: false,
  order: 16,
  year: 2026,
  provenance: "personal",
  provenanceNote: "A personal project built on top of the ledger I wrote during my internship at Zetheta Algorithms.",
  role: "Sole author",
  coverImage: { src: "/projects/ledger-ops-console/accounts.jpg", alt: "The Ledger Ops Console chart of accounts: a table of account codes, names, types, currencies and statuses, with filters above it.", width: 1440, height: 900 },
  screenshots: [
    { src: "/projects/ledger-ops-console/trial-balance.jpg", alt: "The reports page showing a trial balance marked Balanced, with debits, credits and net per account.", width: 1440, height: 900, caption: "Reports: the trial balance, with income statement, balance sheet and FX exposure tabs." },
    { src: "/projects/ledger-ops-console/audit.jpg", alt: "The audit page with a date range, a verified hash-chain status and an empty anomalies list.", width: 1440, height: 900, caption: "Audit: hash-chain verification and anomaly detection for a date range." },
  ],

  repositoryUrl: ledgerRepo,
  liveUrl: "https://ledger-system-frontend.vercel.app",
  relatedProjects: [{ slug: "double-entry-ledger", label: "The ledger backend it runs" }],

  technologies: ["typescript", "nextjs", "tanstack-query", "react-hook-form", "zod", "radix", "tailwindcss", "playwright"],
  programmingLanguages: ["typescript"],
  frameworks: ["nextjs", "react", "tanstack-query", "react-hook-form", "radix", "tailwindcss"],
  databases: [],
  infrastructure: ["vercel"],
  developerTools: ["zod", "decimal-js", "vitest", "testing-library", "playwright"],

  engineeringConcepts: ["server-side proxy", "typed forms", "decimal money", "accessibility testing"],
  keyFeatures: [
    "Forms for all 22 transaction types",
    "Journal browser and chart of accounts",
    "Currency conversion, rates and reversals",
    "Audit-trail verification and reports, including reconciliation",
  ],
  architecture: {
    summary:
      "Architecture: the browser calls a server-side proxy route in the Next.js app, which adds the API key and forwards each request to the ledger API.",
    caption: "Figure 2. How a request reaches the ledger.",
    description: [
      "The proxy route is the only code that talks to the ledger. It holds the API key as a server-only variable and forwards requests from the same origin.",
    ],
    flow: [
      { id: "ui", kind: "ui", title: "Console pages", short: "Console", detail: "Forms, tables, reports" },
      { id: "proxy", kind: "service", title: "Proxy route", short: "Proxy", detail: "Holds the API key" },
      { id: "api", kind: "external", title: "Ledger API", short: "Ledger API", detail: "Double-entry backend" },
    ],
  },
  challenges: [
    {
      title: "An API key that never reaches the browser",
      problem: "The ledger authenticates with API keys that carry a role. Shipping a key in client code would hand that role to anyone with devtools.",
      approach: "A single proxy route holds the key on the server and forwards every request, so the browser only ever talks to its own origin.",
      evidence: [{ path: "app/api/proxy/[...path]/route.ts", url: `${ledgerRepo}/blob/main/app/api/proxy/%5B...path%5D/route.ts` }],
    },
  ],
  engineeringDecisions: [],
  testing: {
    summary: "7 unit test files (Vitest and Testing Library) and an accessibility test in Playwright with axe.",
  },
  deployment: { summary: "Deployed on Vercel." },
};

const paymentsRepo = "https://github.com/Ukashatu40/payment-orchestration-frontend";

export const paymentConsoles: Project = {
  slug: "payment-ops-and-merchant-portals",
  title: "Payment Ops Console and Merchant Portal",
  shortDescription:
    "Two Next.js apps in one Turborepo: an operations console for gateways, routing and reconciliation, and a portal where merchants track payments and refunds.",
  fullDescription: [
    "The frontends for the payment orchestration engine, built as a Turborepo with two Next.js apps and shared packages for the API client, authentication and UI components.",
    "The ops console covers gateways and their circuit breakers, routing, transactions, reconciliation, webhooks and users. The merchant portal shows a volume overview, transactions with their timelines, refunds and profile settings.",
  ],
  kind: "Two web apps (monorepo)",
  primaryCategory: "frontend",
  categories: ["frontend", "fintech"],
  featured: false,
  order: 17,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Built during my internship at Zetheta Algorithms.",
  role: "Sole author",
  screenshots: [],

  repositoryUrl: paymentsRepo,
  liveUrl: "https://ops-psi-neon.vercel.app",
  liveNote: "The live link is the ops console. It needs a sign-in, and there's no public demo account.",
  relatedProjects: [{ slug: "payment-orchestration-engine", label: "The payment engine they run" }],

  technologies: ["typescript", "nextjs", "turborepo", "tanstack-query", "recharts", "react-hook-form", "zod", "tailwindcss"],
  programmingLanguages: ["typescript"],
  frameworks: ["nextjs", "react", "tanstack-query", "react-hook-form", "recharts", "tailwindcss"],
  databases: [],
  infrastructure: ["vercel", "github-actions"],
  developerTools: ["turborepo", "zod", "playwright"],

  engineeringConcepts: ["monorepo", "shared ui package", "role-based access", "server-side proxy"],
  keyFeatures: [
    "Ops: gateways with circuit-breaker state, routing, reconciliation and webhooks",
    "Ops: transactions and user management",
    "Merchant: volume overview chart, transactions with timelines and refunds",
    "Shared packages for the API client, auth and UI components",
  ],
  architecture: {
    summary:
      "Architecture: the ops console and merchant portal share API-client, auth and UI packages, and each forwards API calls through its own server-side route to the payment engine.",
    caption: "Figure 2. Two apps on shared packages.",
    description: [
      "Both apps are thin: shared packages provide the typed API client and query hooks, cookie-based auth and role checks, and the component library, including a confirmation dialog for dangerous actions.",
    ],
    flow: [
      { id: "apps", kind: "ui", title: "Ops + merchant apps", short: "Two apps", detail: "Next.js, Turborepo" },
      { id: "packages", kind: "service", title: "Shared packages", short: "Packages", detail: "API client, auth, UI" },
      { id: "proxy", kind: "service", title: "API route", short: "API route", detail: "Server-side forwarding" },
      { id: "engine", kind: "external", title: "Payment engine", short: "Engine", detail: "Orchestration API" },
    ],
    preview: ["apps", "packages", "engine"],
  },
  challenges: [],
  engineeringDecisions: [],
  testing: { summary: "Playwright sign-in tests for both apps, and unit tests in the shared auth and UI packages." },
  deployment: { summary: "The ops console is deployed on Vercel; CI runs on GitHub Actions." },
};

const zareRepo = "https://github.com/Ukashatu40/zare-notification-frontend";

export const zareConsole: Project = {
  slug: "zare-notification-console",
  title: "Zare Notification Console",
  shortDescription:
    "The console for the notification engine: a live feed of delivery states, failed-delivery triage, compliance evidence and a per-user workspace, in English, Hausa and Pidgin.",
  fullDescription: [
    "Zare (Hausa for \"thread\") is the web console for the event-driven notification engine. It serves two audiences in one app.",
    "Admins and operators get a live feed of every state change, failed-delivery triage, delivery analytics, compliance evidence and system health. For any chosen user there's a workspace with their inbox, notification preferences, append-only consent and data erasure. Operators can also send a real event and preview exactly what a person would receive, in any supported language.",
  ],
  kind: "Web console",
  primaryCategory: "frontend",
  categories: ["frontend"],
  featured: false,
  order: 18,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Built during my internship at Zetheta Algorithms.",
  role: "Sole author",
  screenshots: [],

  repositoryUrl: zareRepo,
  liveUrl: "https://zare-notification-frontend.vercel.app",
  liveNote: "Signing in needs an API key for a role, so there's no public demo account.",
  relatedProjects: [{ slug: "event-driven-notification-engine", label: "The notification engine it runs" }],

  technologies: ["typescript", "react", "vite", "tanstack-query", "react-router", "socket-io", "i18next", "tailwindcss"],
  programmingLanguages: ["typescript"],
  frameworks: ["react", "vite", "tanstack-query", "react-router", "socket-io", "i18next", "tailwindcss"],
  databases: [],
  infrastructure: ["vercel"],
  developerTools: ["zod", "vitest"],

  engineeringConcepts: ["live updates", "internationalisation", "role-based views", "consent management"],
  keyFeatures: [
    "Live feed of delivery state changes over Socket.IO",
    "Failed-delivery (dead-letter) triage",
    "Analytics, compliance evidence and system health",
    "Per-user workspace: inbox, preferences, consent and erasure",
    "Send an event and preview the message in English, Hausa or Pidgin",
  ],
  architecture: {
    summary:
      "Architecture: the React console reads the notification engine's REST API through TanStack Query and receives live state changes over a Socket.IO connection.",
    caption: "Figure 2. Requests and live updates.",
    description: ["The live feed needs an admin or operator session. The user workspace works for any role, for a chosen user."],
    flow: [
      { id: "console", kind: "ui", title: "React console", short: "Console", detail: "Ops + user workspace" },
      { id: "query", kind: "service", title: "TanStack Query", short: "Queries", detail: "REST calls, caching" },
      { id: "engine", kind: "external", title: "Notification engine", short: "Engine", detail: "REST API" },
    ],
    branches: [
      {
        from: "console",
        via: "async",
        direction: "in",
        node: { id: "socket", kind: "service", title: "Socket.IO feed", short: "Live feed", detail: "State changes" },
      },
    ],
  },
  challenges: [],
  engineeringDecisions: [],
  testing: { summary: "Vitest tests for the API client and the translations." },
  deployment: { summary: "Deployed on Vercel." },
  limitations: ["The Hausa and Pidgin translations are drafts waiting for review by native speakers."],
};

/** The PayScale repository isn't public yet, so no code links. */
export const payscaleConsoles: Project = {
  slug: "payscale-console-and-peak-load",
  title: "PayScale Console and Peak Load",
  shortDescription:
    "Two frontends for the PayScale prototype: a wallet and operations console, and Peak Load, a game that drives load and failures through the real system and scores the result.",
  fullDescription: [
    "The PayScale Console has two sides. The wallet side opens a sandbox wallet, sends payments and shows live updates, history, saga timelines and reversals. The operations side shows live metrics, circuit breakers, consumer lag, reconciliation, audit verification, chaos flags, freezes and settlement.",
    "Peak Load is a control room built as a game. You choose infrastructure levers within a monthly budget and launch a mission: the game turns the levers into live feature flags, drives load through the real load balancer, injects the mission's failures, then runs reconciliation and the audit-chain check and scores the run out of 1,000.",
  ],
  kind: "Web console + simulation game",
  primaryCategory: "frontend",
  categories: ["frontend", "fintech", "infrastructure"],
  featured: false,
  order: 19,
  year: 2026,
  provenance: "internship",
  provenanceNote: "Built during my internship at Zetheta Algorithms. The repository isn't public yet.",
  role: "Sole author",
  screenshots: [],
  relatedProjects: [{ slug: "high-throughput-payments-architecture", label: "The payments system they drive" }],

  technologies: ["javascript", "typescript", "nodejs", "haproxy", "docker"],
  programmingLanguages: ["javascript", "typescript"],
  frameworks: ["nodejs"],
  databases: [],
  infrastructure: ["docker", "haproxy"],
  developerTools: [],

  engineeringConcepts: ["live updates", "chaos experiments", "feature flags", "reconciliation"],
  keyFeatures: [
    "Wallet: payments, live updates, history, saga timelines and reversals",
    "Operations: metrics, breakers, consumer lag, reconciliation and audit verification",
    "Peak Load: seven levels, each unlocked by scoring 600 or more on the previous one",
    "Scores availability, latency, correctness, recovery and cost",
  ],
  architecture: {
    summary:
      "Architecture: the console calls the public API through HAProxy and the API gateway; the Peak Load control room sets feature flags, generates load and injects failures, then checks reconciliation and the audit chain.",
    caption: "Figure 2. What each frontend talks to.",
    description: [
      "The console is served by the API gateway itself. The game's control room is a separate service that drives the same running system, so a mission exercises the real code paths.",
    ],
    flow: [
      { id: "console", kind: "ui", title: "PayScale Console", short: "Console", detail: "Wallet + operations" },
      { id: "lb", kind: "service", title: "HAProxy + gateway", short: "Gateway", detail: "Public API" },
      { id: "system", kind: "external", title: "Payments system", short: "System", detail: "Shards, Kafka, sagas" },
    ],
    branches: [
      {
        from: "system",
        via: "async",
        direction: "in",
        node: { id: "game", kind: "ui", title: "Peak Load control room", short: "Peak Load", detail: "Load, chaos, scoring" },
      },
    ],
  },
  challenges: [
    {
      title: "A game that finds real bugs",
      problem: "Load tests that only measure throughput miss correctness failures that appear under stress.",
      approach:
        "Every mission ends with reconciliation and an audit-chain check, and correctness is worth 300 of the 1,000 points. A double credit under overload was found by the reconciliation service during a Peak Load run.",
    },
  ],
  engineeringDecisions: [],
  deployment: { summary: "Runs as part of the PayScale Docker Compose setup; it isn't deployed publicly." },
};
