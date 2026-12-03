import type { Project } from "@/types/project";

/** Employment work: described only. The repositories are private. */
export const inventoryManagement: Project = {
  slug: "inventory-management",
  title: "Inventory and Equipment Management",
  shortDescription:
    "Tracks warehouses, stock movements, equipment assignments and maintenance, with an audit log.",
  fullDescription: [
    "An internal tool for Ratel Plus to manage inventory and equipment: warehouses and their locations, stock movements, who has which piece of equipment, maintenance records and a dashboard.",
    "Stock movements, equipment assignments and maintenance changes each run inside a database transaction, and changes are recorded in an audit log.",
  ],
  kind: "Full-stack web app",
  primaryCategory: "full-stack",
  categories: ["full-stack"],
  featured: false,
  order: 9,
  year: 2026,
  provenance: "employment",
  provenanceNote: "Built at Ratel Plus.",
  role: "Main author (134 of 140 commits)",
  screenshots: [],

  technologies: ["typescript", "nestjs", "nextjs", "postgresql", "prisma", "tanstack-query", "bullmq", "docker"],
  programmingLanguages: ["typescript"],
  frameworks: ["nestjs", "express", "nextjs", "react", "tanstack-query", "zustand", "tailwindcss"],
  databases: ["postgresql", "prisma"],
  messaging: ["bullmq"],
  infrastructure: ["docker", "nginx"],
  developerTools: ["swagger", "jwt", "jest"],

  engineeringConcepts: ["database transactions", "role-based access", "audit logging", "stock movements"],
  keyFeatures: [
    "Warehouses and storage locations",
    "Stock movements and inventory balances",
    "Equipment assignment and return",
    "Maintenance records",
    "Audit log and dashboard",
  ],
  architecture: {
    summary:
      "Architecture: the Next.js web app calls the inventory API, which checks roles and runs each stock workflow as a transaction against PostgreSQL; changes are recorded in an audit log.",
    caption: "Figure 2. A stock movement from the web app to the database.",
    description: [
      "Stock movements, equipment assignments and maintenance each run inside a Prisma transaction, so the records a workflow touches are updated together or not at all.",
    ],
    flow: [
      { id: "web", kind: "ui", title: "Web app", detail: "Next.js, TanStack Query" },
      { id: "api", kind: "service", title: "Inventory API", short: "API", detail: "JWT, role guards" },
      { id: "workflows", kind: "service", title: "Stock workflows", short: "Workflows", detail: "One transaction each" },
      { id: "db", kind: "store", title: "PostgreSQL", detail: "Balances and movements" },
    ],
    branches: [{ from: "api", via: "sync", node: { id: "audit", kind: "service", title: "Audit log", detail: "Records changes" } }],
    preview: ["api", "workflows", "db"],
  },
  challenges: [
    {
      title: "Records that stay consistent",
      problem: "A movement recorded without the matching change to the item, or the other way round, leaves the stock records wrong.",
      approach: "Each workflow (a stock movement, an assignment or its return, a maintenance record) runs in one Prisma transaction.",
    },
  ],
  engineeringDecisions: [],
  deployment: {
    summary: "Docker Compose behind Nginx.",
    items: ["PostgreSQL, API and web app in Docker Compose", "Nginx with a TLS redirect", "Deploy scripts and a deployment guide"],
  },
  limitations: ["Test coverage is thin: two spec files in the API and none in the web app yet."],
  confidentialityNotes: "This is my employer's system. The code is private, so this page describes it without code or screenshots.",
};
