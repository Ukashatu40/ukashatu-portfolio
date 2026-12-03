import Link from "next/link";

import { PageSection } from "@/components/layout/PageSection";
import { MarkTile } from "@/components/ui/MarkTile";
import { getSiteContent } from "@/lib/content";
import { buildSkillGroups } from "@/lib/skills";

/**
 * Technical skills, grouped by layer. Each technology shows its logo and name and links to
 * the case studies that use it; the count is evidence, not a rating.
 */
export async function Skills() {
  const { projects } = await getSiteContent();
  const skillGroups = buildSkillGroups(projects);
  return (
    <PageSection id="skills" title="Skills">
      <p className="reveal max-w-[60ch] text-body-lg">
        Every technology here is used in at least one of the case studies on this site. The number is how many
        projects use it; select one to see them.
      </p>

      <div className="mt-10 space-y-10">
        {skillGroups.map((group) => (
          <section key={group.id} aria-labelledby={`skills-${group.id}`} className="reveal">
            <h3 id={`skills-${group.id}`} className="text-h3 font-semibold">
              {group.label}
            </h3>
            <p className="mt-1 text-small text-ink-muted">{group.description}</p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill.slug}>
                  <Link
                    href={skill.href}
                    className="group relative inline-flex min-h-10 items-center gap-2 rounded-control border border-line bg-surface py-1.5 pr-3 pl-2 text-small transition-[border-color,background-color] duration-150 ease-standard hover:border-line-strong hover:bg-raised"
                  >
                    <MarkTile icon={skill.technology.icon} monogram={skill.technology.monogram} />
                    <span className="font-semibold">{skill.technology.name}</span>
                    <span className="text-caption text-ink-muted tabular-nums">
                      {skill.projectCount}
                      <span className="sr-only">
                        {skill.projectCount === 1 ? " project" : " projects"}: see them in the catalogue
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageSection>
  );
}
