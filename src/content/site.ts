import type { ContactLink, NavItem } from "@/types/content";

/**
 * Site-wide facts. Anything that isn't verified yet is `null` and simply not rendered
 * (see docs/portfolio-content-plan.md §1 for what still needs confirming).
 */
export const site = {
  name: "Ukashatu Abdullahi",
  role: "Full-stack software engineer",
  focus: "Backend and financial systems",
  description:
    "Ukashatu Abdullahi is a full-stack software engineer who builds ledgers, payment engines and event-driven backends, and the interfaces people use to run them.",
  /** Shown in the footer. Update when content changes. */
  lastUpdated: "2026-12-03",
  /** Public résumé (PDF on Google Drive, shared by link). Hidden while null. */
  resumeUrl:
    "https://drive.google.com/file/d/16vGvECJ9V4SjGTO64jtBmN3umu7CMr8U/view?usp=sharing" as string | null,
  /** From the résumé. Hidden while null. */
  location: "Kano, Nigeria" as string | null,
  /** One-line availability status for the hero. Hidden while null. */
  availability: null as string | null,
} as const;

export const navigation: readonly NavItem[] = [
  { label: "Projects", href: "/projects", status: "live" },
  { label: "Experience", href: "/#experience", status: "live" },
  { label: "Skills", href: "/#skills", status: "live" },
  { label: "About", href: "/#about", status: "live" },
  { label: "Contact", href: "/#contact", status: "live" },
];

export const liveNavigation = navigation.filter((item) => item.status === "live");

/** Public contact address. Set to null to hide the email row. */
const publicEmail: string | null = "ukasha.abdul.dev@gmail.com";

/** Public phone number in E.164 form, with a readable version. Set to null to hide the row. */
const publicPhone: { e164: string; display: string } | null = {
  e164: "+2349026885535",
  display: "+234 902 688 5535",
};

export const contactLinks: readonly ContactLink[] = [
  ...(publicEmail
    ? [
        {
          kind: "email" as const,
          label: "Email",
          handle: publicEmail,
          href: `mailto:${publicEmail}`,
        },
      ]
    : []),
  {
    kind: "github",
    label: "GitHub",
    handle: "Ukashatu40",
    href: "https://github.com/Ukashatu40",
  },
  {
    kind: "linkedin",
    label: "LinkedIn",
    handle: "ukashatu-abdullahi",
    href: "https://www.linkedin.com/in/ukashatu-abdullahi-17b4312b0/",
  },
  ...(publicPhone
    ? [
        {
          kind: "phone" as const,
          label: "Phone",
          handle: publicPhone.display,
          href: `tel:${publicPhone.e164}`,
        },
      ]
    : []),
];
