import { allTechnologies, catalogueHref } from "@/lib/projects";
import { getTechnology, type TechSlug, type Technology } from "@/lib/tech";
import type { TechLayer } from "@/types/content";
import type { Project } from "@/types/project";

/**
 * Skills are derived from the projects, not typed in by hand: a technology appears only
 * if at least one published case study uses it, and it links to those case studies.
 * There are deliberately no ratings or proficiency levels.
 */

export type SkillGroupId = "languages" | "frontend" | "backend" | "data" | "infrastructure" | "testing";

const groups: readonly { id: SkillGroupId; label: string; description: string; layers: readonly TechLayer[] }[] = [
  {
    id: "languages",
    label: "Programming languages",
    description: "What the projects are written in.",
    layers: ["language"],
  },
  {
    id: "frontend",
    label: "Frontend engineering",
    description: "Consoles, dashboards and apps, mostly React and Next.js.",
    layers: ["frontend"],
  },
  {
    id: "backend",
    label: "Backend engineering",
    description: "APIs, messaging, background jobs and the services they integrate with.",
    layers: ["backend", "messaging", "integration"],
  },
  {
    id: "data",
    label: "Databases and data",
    description: "Relational stores first, with ORMs and migrations alongside.",
    layers: ["data"],
  },
  {
    id: "infrastructure",
    label: "Infrastructure and DevOps",
    description: "Containers, CI, proxies, observability and hosting.",
    layers: ["infrastructure"],
  },
  {
    id: "testing",
    label: "Testing and developer tools",
    description: "Test runners, load testing, validation and API documentation.",
    layers: ["testing", "tooling"],
  },
];

export type Skill = { slug: TechSlug; technology: Technology; projectCount: number; href: string };
export type SkillGroupView = { id: SkillGroupId; label: string; description: string; skills: Skill[] };

export function buildSkillGroups(projects: readonly Project[]): SkillGroupView[] {
  const counts = new Map<TechSlug, number>();
  for (const project of projects) {
    for (const slug of allTechnologies(project)) counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }

  return groups.map((group) => {
    const skills = [...counts.entries()]
      .map(([slug, projectCount]) => ({ slug, technology: getTechnology(slug), projectCount, href: catalogueHref({ tech: slug }) }))
      .filter((skill) => group.layers.includes(skill.technology.layer))
      // Most-used first, so the list reads as evidence; ties alphabetically.
      .sort((a, b) => b.projectCount - a.projectCount || a.technology.name.localeCompare(b.technology.name));
    return { id: group.id, label: group.label, description: group.description, skills };
  });
}

