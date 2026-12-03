import { ArrowUpRight } from "lucide-react";

import { SystemFigure } from "@/components/diagram/SystemFigure";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { paymentOrchestrationDiagram } from "@/content/diagrams/payment-orchestration";
import { getSiteContent } from "@/lib/content";

export async function Hero() {
  const { profile: site, contactLinks } = await getSiteContent();
  const hero = site.hero;
  const github = contactLinks.find((link) => link.kind === "github");
  return (
    <section aria-labelledby="hero-title" className="page-container pt-12 pb-20 sm:pt-16 lg:pt-24 lg:pb-28">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          {site.availability && (
            <p className="mb-6 inline-flex items-center gap-2 text-small text-ink-muted">
              <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
              {site.availability}
            </p>
          )}

          <h1 id="hero-title" className="font-wide text-display-xl font-semibold">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-[36rem] text-body-lg text-ink-muted">{hero.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#contact">Get in touch</ButtonLink>
            {github && (
              <ButtonLink
                href={github.href}
                variant="secondary"
                icon={<ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />}
              >
                View GitHub
              </ButtonLink>
            )}
          </div>
        </div>

        <SystemFigure diagram={paymentOrchestrationDiagram} className="lg:col-span-6" />
      </div>
    </section>
  );
}
