/** Shared content types. Content lives in `src/content`; components only render it. */

export type NavItem = {
  label: string;
  href: string;
  /**
   * `planned` items stay in the data so the nav grows without code changes,
   * but are not rendered until their route exists.
   */
  status: "live" | "planned";
};

export type ContactKind = "email" | "github" | "linkedin" | "phone";

export type ContactLink = {
  kind: ContactKind;
  label: string;
  /** What the visitor sees, e.g. a handle or address. */
  handle: string;
  href: string;
};

export type Principle = {
  title: string;
  body: string;
};

/** Layers order technology lists: language → framework → data → messaging → infrastructure → tools. */
export type TechLayer =
  | "language"
  | "backend"
  | "frontend"
  | "data"
  | "messaging"
  | "infrastructure"
  | "testing"
  | "tooling"
  | "integration";

export type FocusArea = {
  title: string;
  body: string;
  /** Case-study slugs that show this work. */
  projects: readonly string[];
};

/** One role at an organisation. Dates are "Month YYYY"; `end: null` means current. */
export type Role = {
  title: string;
  start: string;
  end: string | null;
  location: string;
  /** Short, factual lines. No unverified metrics. */
  highlights: readonly string[];
};

export type ExperienceEntry = {
  organisation: string;
  /** Most recent role first. */
  roles: readonly Role[];
  /** Case studies from this organisation, by slug. */
  projects?: readonly string[];
};

export type EducationEntry = {
  institution: string;
  qualification: string;
  location: string;
  start: string;
  end: string;
};

export type Certification = {
  name: string;
  issuer: string;
  /** Public verification link, when one exists. */
  url?: string;
};
