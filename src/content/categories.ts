import type { Category, CategoryId, Provenance, ProjectStatus } from "@/types/project";

/** The catalogue's filters, in display order (docs/portfolio-design-direction.md §8.1). */
export const categories: readonly Category[] = [
  {
    id: "full-stack",
    label: "Full-stack products",
    noun: ["full-stack product", "full-stack products"],
    description: "A backend and the interface people use to run it.",
  },
  {
    id: "frontend",
    label: "Frontend & mobile",
    noun: ["frontend or mobile project", "frontend and mobile projects"],
    description: "Consoles, dashboards and apps: the interfaces people use to run a system.",
  },
  {
    id: "backend",
    label: "Backend & distributed systems",
    noun: ["backend and distributed systems project", "backend and distributed systems projects"],
    description: "Services, queues and data stores that stay correct under load and failure.",
  },
  {
    id: "fintech",
    label: "Fintech & financial systems",
    noun: ["fintech and financial systems project", "fintech and financial systems projects"],
    description: "Ledgers, payments, compliance and anything where money has to add up.",
  },
  {
    id: "ai-data",
    label: "AI & data applications",
    noun: ["AI and data project", "AI and data projects"],
    description: "Applications built around a model or a data pipeline.",
  },
  {
    id: "infrastructure",
    label: "Infrastructure & developer tools",
    noun: ["infrastructure and developer tools project", "infrastructure and developer tools projects"],
    description: "Deployment, observability, CI and the tooling around systems.",
  },
];

const byId = new Map(categories.map((category) => [category.id, category]));

export function getCategory(id: CategoryId): Category {
  const category = byId.get(id);
  if (!category) throw new Error(`Unknown category "${id}".`);
  return category;
}

export function isCategoryId(value: string): value is CategoryId {
  return byId.has(value as CategoryId);
}

export const provenanceLabels: Record<Provenance, string> = {
  personal: "Personal",
  internship: "Internship",
  employment: "Employment",
  team: "Team project",
  assessment: "Take-home",
  course: "Course project",
};

export const statusLabels: Record<ProjectStatus, string> = {
  "in-progress": "In progress",
};
