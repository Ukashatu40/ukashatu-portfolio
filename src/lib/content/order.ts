import type { Project } from "@/types/project";

/** Display order: featured first, then the manual order. */
export function sortForDisplay(projects: readonly Project[]): Project[] {
  return [...projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order,
  );
}
