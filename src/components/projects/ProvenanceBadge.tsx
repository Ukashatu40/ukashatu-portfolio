import { BookOpen, Briefcase, CircleDashed, ClipboardCheck, GraduationCap, User, Users, type LucideIcon } from "lucide-react";

import { provenanceLabels, statusLabels } from "@/content/categories";
import { cn } from "@/lib/cn";
import type { Project, Provenance } from "@/types/project";

const icons: Record<Provenance, LucideIcon> = {
  personal: User,
  internship: GraduationCap,
  employment: Briefcase,
  team: Users,
  assessment: ClipboardCheck,
  course: BookOpen,
};

/** Where the work comes from, plus "In progress" when that is verified. Plain text, never a link. */
export function ProvenanceBadge({ project, className }: { project: Project; className?: string }) {
  const { provenance, status } = project;
  if (!provenance && !status) return null;
  const Icon = provenance ? icons[provenance] : null;

  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-ink-muted", className)}>
      {provenance && Icon && (
        <span className="inline-flex items-center gap-1.5">
          <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
          {provenanceLabels[provenance]}
        </span>
      )}
      {status && (
        <span className="inline-flex items-center gap-1.5 text-ink">
          <CircleDashed aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
          {statusLabels[status]}
        </span>
      )}
    </p>
  );
}
