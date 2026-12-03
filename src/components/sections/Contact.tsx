import { ArrowUpRight } from "lucide-react";

import { ContactMark } from "@/components/contact/ContactMark";
import { PageSection } from "@/components/layout/PageSection";
import { CopyButton } from "@/components/ui/CopyButton";
import { getSiteContent } from "@/lib/content";

export async function Contact() {
  const { profile: site, contactLinks } = await getSiteContent();
  return (
    <PageSection id="contact" title="Contact">
      <p className="reveal max-w-[50ch] text-body-lg">
        The quickest way to reach me is email. You can also call, message me on LinkedIn or read through my code on GitHub.
      </p>
      {site.location && (
        <p className="reveal mt-3 text-small text-ink-muted">Based in {site.location} (West Africa Time, UTC+1).</p>
      )}

      <ul className="reveal mt-8 divide-y divide-line border-y border-line">
        {contactLinks.map((link) => (
          <li key={link.kind} className="flex items-center gap-2">
            <a
              href={link.href}
              className="group flex min-h-16 min-w-0 flex-1 items-center gap-4 rounded-control py-3 transition-colors duration-150 hover:bg-surface"
            >
              <ContactMark kind={link.kind} />
              <span className="w-24 shrink-0 font-semibold">{link.label}</span>
              <span className="min-w-0 flex-1 truncate text-ink-muted">{link.handle}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-ink-muted transition-[color,transform] duration-150 ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-act"
                strokeWidth={1.75}
              />
            </a>
            {link.kind === "email" && (
              <CopyButton value={link.handle} label="Copy email address" copiedMessage="Email address copied" />
            )}
            {link.kind === "phone" && (
              <CopyButton value={link.handle} label="Copy phone number" copiedMessage="Phone number copied" />
            )}
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
