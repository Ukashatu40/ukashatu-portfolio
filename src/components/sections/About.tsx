import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { PageSection } from "@/components/layout/PageSection";
import { getSiteContent } from "@/lib/content";

export async function About() {
  const {
    profile: site,
    experience,
    education,
    principles,
  } = await getSiteContent();
  const { about, portrait } = site;
  // Current roles, derived from the experience data so the two can't disagree.
  const currentRoles = experience.flatMap((entry) =>
    entry.roles
      .filter((role) => role.end === null)
      .map((role) => `${role.title}, ${entry.organisation}`),
  );
  const latestEducation = education[0];
  const facts = [
    ...(site.location ? [{ term: "Based in", value: [site.location] }] : []),
    ...(currentRoles.length > 0
      ? [{ term: "Currently", value: currentRoles }]
      : []),
    ...(latestEducation
      ? [
          {
            term: "Education",
            value: [
              `${latestEducation.qualification}, ${latestEducation.institution} (${latestEducation.end.split(" ").at(-1)})`,
            ],
          },
        ]
      : []),
  ];

  return (
    <PageSection id="about" title="About">
      <div className="reveal grid gap-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
        {portrait && (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            sizes="(min-width: 640px) 11rem, 9rem"
            className="aspect-[670/824] w-36 rounded-card border border-line object-cover sm:w-44"
          />
        )}
        <div className="max-w-[65ch] space-y-5 text-body-lg">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <dl className="reveal mt-12 grid gap-x-8 gap-y-6 border-y border-line py-6 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt className="text-caption text-ink-muted">{fact.term}</dt>
            {fact.value.map((line) => (
              <dd key={line} className="mt-1 text-small">
                {line}
              </dd>
            ))}
          </div>
        ))}
      </dl>
      {site.resumeUrl && (
        <a
          href={site.resumeUrl}
          className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-control text-small font-semibold text-act underline-offset-4 hover:underline"
        >
          Read my résumé
          <ArrowUpRight
            aria-hidden="true"
            className="size-4"
            strokeWidth={1.75}
          />
        </a>
      )}

      {principles.length > 0 && (
        <div className="mt-14">
          <h3 className="text-h3 font-semibold">How I work</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {principles.map((principle) => (
              <li
                key={principle.title}
                className="reveal grid gap-2 py-6 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-8"
              >
                <p className="font-semibold">{principle.title}</p>
                <p className="text-ink-muted">{principle.body}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </PageSection>
  );
}
