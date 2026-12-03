import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  children: ReactNode;
};

/**
 * Standard content section: the heading sits in a narrow left column (sticky on
 * large screens) and the content in the wide right column, separated by a hairline.
 */
export function PageSection({ id, title, children }: Props) {
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line">
      <div className="page-container grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 id={headingId} className="font-semiwide text-h2 font-semibold lg:sticky lg:top-24">
            {title}
          </h2>
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
