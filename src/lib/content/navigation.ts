import { liveNavigation } from "@/content/site";

import type { SiteContent } from "./types";

/** The main navigation, minus links to sections that are hidden because their list is empty. */
export function visibleNavigation(content: Pick<SiteContent, "experience">) {
  return liveNavigation.filter(
    (item) => item.href !== "/#experience" || content.experience.length > 0,
  );
}
