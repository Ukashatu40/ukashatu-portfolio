import { certifications, education, experience } from "@/content/experience";
import {
  about,
  focusAreas,
  hero,
  portrait,
  principles,
} from "@/content/profile";
import { allProjects } from "@/content/projects";
import { contactLinks, site } from "@/content/site";

import { sortForDisplay } from "./order";
import type { SiteContent } from "./types";

/**
 * The content files in src/content, as a snapshot. They are the database seed, and the
 * read-only fallback when no DATABASE_URL is set (a fresh clone, or a preview without a DB).
 */
export function contentFromFiles(): SiteContent {
  return {
    profile: {
      name: site.name,
      role: site.role,
      focus: site.focus,
      description: site.description,
      location: site.location,
      availability: site.availability,
      resumeUrl: site.resumeUrl,
      hero: { headline: hero.headline, intro: hero.intro },
      about: { paragraphs: about.paragraphs },
      portrait,
    },
    contactLinks,
    principles,
    focusAreas,
    experience,
    education,
    certifications,
    projects: sortForDisplay(allProjects),
    updatedAt: site.lastUpdated,
    source: "files",
  };
}
