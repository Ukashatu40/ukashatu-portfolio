import type { TechSlug } from "@/lib/tech";

import type { DiagramEdgeKind, DiagramNodeKind } from "./diagram";

/**
 * Project content model. One record per project in `src/content/projects/`.
 * Every claim must trace to docs/project-inventory.md. Unknown facts are left out;
 * optional fields exist so nothing has to be invented to fill a slot.
 */

export type CategoryId = "full-stack" | "frontend" | "backend" | "fintech" | "ai-data" | "infrastructure";

export type Category = {
  id: CategoryId;
  /** Filter label. */
  label: string;
  /** Noun phrase for result lines: "Showing 7 {noun}". Singular form first. */
  noun: readonly [singular: string, plural: string];
  description: string;
};

/**
 * Who the work was done for. Shown on every card, so internship, employment and
 * team work are never presented as solo personal projects.
 */
/** `course` marks work built while following a course, so it is never presented as original design. */
export type Provenance = "personal" | "internship" | "employment" | "team" | "assessment" | "course";

/** Only set when a status is verified (e.g. a repo's own status file says so). */
export type ProjectStatus = "in-progress";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type RepositoryLink = {
  /** e.g. "Backend", "Ops console". */
  label: string;
  url: string;
};

export type ArchitectureNode = {
  id: string;
  kind: DiagramNodeKind;
  title: string;
  /** Short label for the card preview (about 12 characters). Defaults to `title`. */
  short?: string;
  /** The mechanism this component is responsible for. Kept under about 30 characters. */
  detail?: string;
  detailIsCode?: boolean;
};

/**
 * Architecture as data. `flow` is the main path, top to bottom (left to right on cards);
 * each branch hangs off one flow node. The layout is computed, so there are no coordinates here.
 */
export type ArchitectureSpec = {
  /** Accessible one-sentence summary of the drawing. */
  summary: string;
  caption: string;
  /** Prose explanation shown beside the figure. */
  description: readonly string[];
  flow: readonly (ArchitectureNode & { via?: DiagramEdgeKind })[];
  branches?: readonly {
    from: string;
    node: ArchitectureNode;
    via: DiagramEdgeKind;
    /** `out` draws the arrow from the flow node to the branch (default); `in` the other way. */
    direction?: "out" | "in";
  }[];
  /** Three flow node ids for the card preview. Defaults to the first three. */
  preview?: readonly [string, string, string];
};

export type ImplementationDetail = {
  title: string;
  /** What had to be true, in plain language. */
  problem: string;
  /** What was built to make it true. */
  approach: string;
  /** Where to see it. Paths render in mono; `url` only for public, verified files. */
  evidence?: readonly { path: string; url?: string }[];
};

export type EngineeringDecision = {
  title: string;
  decision: string;
  /** e.g. "ADR-002". Linked only when the repository is public. */
  reference?: { label: string; url?: string };
};

export type Project = {
  slug: string;
  title: string;
  /** Card description: one sentence, two lines at most. */
  shortDescription: string;
  /** Overview paragraphs on the case study. */
  fullDescription: readonly string[];
  /** What the thing is, e.g. "Backend + web console". */
  kind: string;
  /** `null` when the project fits none of the categories (it then appears only under All). */
  primaryCategory: CategoryId | null;
  categories: readonly CategoryId[];
  featured: boolean;
  /** Manual order: lower comes first. */
  order: number;
  year: number;
  /** Left out when not verified; the badge is then not shown. */
  provenance?: Provenance;
  /** One honest line about where the work comes from. */
  provenanceNote?: string;
  /** Verified authorship, e.g. "Sole author (245 commits)". */
  role?: string;
  status?: ProjectStatus;

  coverImage?: ProjectImage;
  screenshots: readonly ProjectImage[];

  repositoryUrl?: string;
  /** Further public repositories (e.g. a separate frontend). */
  relatedRepositories?: readonly RepositoryLink[];
  liveUrl?: string;
  /** Qualifies the live link, e.g. "Frontend only; sign-in required." */
  liveNote?: string;
  /** Other catalogue entries that are part of the same system, e.g. a backend and its console. */
  relatedProjects?: readonly { slug: string; label: string }[];

  /** Headline stack shown on cards, most important first. */
  technologies: readonly TechSlug[];
  programmingLanguages: readonly TechSlug[];
  frameworks: readonly TechSlug[];
  databases: readonly TechSlug[];
  messaging?: readonly TechSlug[];
  infrastructure: readonly TechSlug[];
  developerTools: readonly TechSlug[];
  integrations?: readonly TechSlug[];

  /** Short lower-case tags; the first three show on cards. */
  engineeringConcepts: readonly string[];
  keyFeatures: readonly string[];
  problem?: string;
  solution?: string;
  architecture?: ArchitectureSpec;
  /** "Key implementation details": problem → approach → evidence. */
  challenges: readonly ImplementationDetail[];
  engineeringDecisions: readonly EngineeringDecision[];
  testing?: { summary: string; items?: readonly string[] };
  deployment?: { summary: string; items?: readonly string[] };
  /** Honest limitations and what's not built. */
  limitations?: readonly string[];
  /** Public-safe note shown on the case study, e.g. why code isn't linked. */
  confidentialityNotes?: string;
};
