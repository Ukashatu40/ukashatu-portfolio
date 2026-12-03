import { ArrowUpRight, Award, GraduationCap } from "lucide-react";

import { PageSection } from "@/components/layout/PageSection";
import { getSiteContent } from "@/lib/content";

/** Education and certifications, as listed on the résumé. */
export async function Credentials() {
  const { certifications, education } = await getSiteContent();
  if (certifications.length === 0 && education.length === 0) return null;
  const title =
    education.length === 0
      ? "Certifications"
      : certifications.length === 0
        ? "Education"
        : "Education and certifications";
  return (
    <PageSection id="certifications" title={title}>
      {education.length > 0 && (
        <>
          <h3 className="text-h3 font-semibold">Education</h3>
          <ul className="reveal mt-5 divide-y divide-line border-y border-line">
            {education.map((entry) => (
              <li key={entry.institution} className="flex gap-4 py-5">
                <GraduationCap
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-ink-muted"
                  strokeWidth={1.5}
                />
                <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div>
                    <p className="font-semibold">{entry.qualification}</p>
                    <p className="text-small text-ink-muted">
                      {entry.institution}, {entry.location}
                    </p>
                  </div>
                  <p className="text-small text-ink-muted tabular-nums">
                    {entry.start} – {entry.end}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {certifications.length > 0 && (
        <>
          <h3
            className={
              education.length > 0
                ? "mt-14 text-h3 font-semibold"
                : "text-h3 font-semibold"
            }
          >
            Certifications
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {certifications.map((cert) => (
              <li
                key={cert.name}
                className="reveal flex gap-3 rounded-card border border-line bg-surface p-4"
              >
                <Award
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-ink-muted"
                  strokeWidth={1.5}
                />
                <div className="min-w-0">
                  {cert.url ? (
                    <a
                      href={cert.url}
                      className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
                    >
                      {cert.name}
                      <span className="sr-only">
                        {" "}
                        (verify on {cert.issuer})
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5"
                        strokeWidth={1.75}
                      />
                    </a>
                  ) : (
                    <p className="font-semibold">{cert.name}</p>
                  )}
                  <p className="text-small text-ink-muted">{cert.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </PageSection>
  );
}
