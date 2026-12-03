import type { ListEntity } from "@/lib/content/repository";

/** URL segment → list, with the copy each admin page needs. */
export const adminLists = {
  "focus-areas": {
    entity: "focusArea",
    title: "Focus areas",
    noun: "focus area",
    description:
      "The engineering interests section, each linked to the projects that show it.",
    describe: (row: Record<string, unknown>) => ({
      name: String(row.title),
      detail: String(row.body),
    }),
  },
  principles: {
    entity: "principle",
    title: "How I work",
    noun: "principle",
    description: "The principles listed in About.",
    describe: (row: Record<string, unknown>) => ({
      name: String(row.title),
      detail: String(row.body),
    }),
  },
  education: {
    entity: "education",
    title: "Education",
    noun: "education entry",
    description: "Shown under Credentials.",
    describe: (row: Record<string, unknown>) => ({
      name: String(row.qualification),
      detail: `${String(row.institution)} · ${String(row.start)} – ${String(row.end)}`,
    }),
  },
  certifications: {
    entity: "certification",
    title: "Certifications",
    noun: "certification",
    description:
      "Shown under Credentials. Add a link only where the certificate can be verified.",
    describe: (row: Record<string, unknown>) => ({
      name: String(row.name),
      detail: String(row.issuer),
    }),
  },
  "contact-links": {
    entity: "contactLink",
    title: "Contact links",
    noun: "contact link",
    description: "Shown in Contact and the footer. Use a public email only.",
    describe: (row: Record<string, unknown>) => ({
      name: String(row.label),
      detail: String(row.handle),
    }),
  },
} as const satisfies Record<
  string,
  {
    entity: ListEntity;
    title: string;
    noun: string;
    description: string;
    describe: (row: Record<string, unknown>) => {
      name: string;
      detail: string;
    };
  }
>;

export type AdminListKey = keyof typeof adminLists;

export function isAdminListKey(value: string): value is AdminListKey {
  return Object.hasOwn(adminLists, value);
}

/** Blank values for a new item, in the shape its form edits. */
export const blankListItem: Record<ListEntity, Record<string, unknown>> = {
  focusArea: { title: "", body: "", projectSlugs: [] },
  principle: { title: "", body: "" },
  education: {
    institution: "",
    qualification: "",
    location: "",
    start: "",
    end: "",
  },
  certification: { name: "", issuer: "", url: "" },
  contactLink: { kind: "email", label: "", handle: "", href: "" },
};

/** A stored row in form shape: only the editable fields, with "not set" as an empty string. */
export function rowToListValues(
  entity: ListEntity,
  row: Record<string, unknown>,
): Record<string, unknown> {
  return Object.fromEntries(
    Object.keys(blankListItem[entity]).map((key) => [key, row[key] ?? ""]),
  );
}
