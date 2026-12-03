import type {
  Certification,
  ContactLink,
  EducationEntry,
  ExperienceEntry,
  FocusArea,
  Principle,
} from "@/types/content";
import type { Project } from "@/types/project";

/** Who the site is about. One record; edited on the admin's Profile page. */
export type Profile = {
  name: string;
  role: string;
  focus: string;
  description: string;
  location: string | null;
  availability: string | null;
  resumeUrl: string | null;
  hero: { headline: string; intro: string };
  about: { paragraphs: readonly string[] };
  portrait: { src: string; alt: string; width: number; height: number } | null;
};

/**
 * Everything the public site renders, loaded as one snapshot. The site is small (tens of
 * records), so one cached read is simpler and faster than a query per section.
 */
export type SiteContent = {
  profile: Profile;
  contactLinks: readonly ContactLink[];
  principles: readonly Principle[];
  focusAreas: readonly FocusArea[];
  experience: readonly ExperienceEntry[];
  education: readonly EducationEntry[];
  certifications: readonly Certification[];
  /** Published projects only, in display order: featured first, then manual order. */
  projects: readonly Project[];
  /** ISO date of the last content change. */
  updatedAt: string;
  /** Where this snapshot came from, for the admin and for debugging. */
  source: "database" | "files";
};
