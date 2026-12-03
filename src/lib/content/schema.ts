import { z } from "zod";

import { categories } from "@/content/categories";
import { techSlugs, type TechSlug } from "@/lib/tech";
import type { CategoryId, Provenance } from "@/types/project";

/**
 * Validation for every admin write. These schemas are the one definition of "valid content":
 * the admin forms, the server actions and the seed all go through them, so the public site
 * never renders a record the build-time content couldn't have expressed.
 *
 * Cross-record rules (a related project or focus area pointing at a real slug) need the
 * database, so they live in the repository; everything about a single record lives here.
 */

// ---------------------------------------------------------------- primitives

/** Required single-line text. */
const text = (max: number) =>
  z
    .string()
    .trim()
    .min(1, "Required.")
    .max(max, `Keep it under ${max} characters.`);

/** Optional text: an empty field means "not set". */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep it under ${max} characters.`)
    .optional()
    .transform((value) => (value ? value : undefined));

/** Non-empty lines; blank entries are dropped rather than rejected. */
const lines = (maxEach: number, maxCount = 40) =>
  z
    .array(
      z
        .string()
        .trim()
        .max(maxEach, `Keep each line under ${maxEach} characters.`),
    )
    .transform((items) => items.filter((item) => item.length > 0))
    .pipe(z.array(z.string()).max(maxCount, `At most ${maxCount} entries.`));

const httpsUrl = z
  .string()
  .trim()
  .max(500)
  .refine((value) => {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "Use a full https:// address.");

const optionalHttpsUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .transform((value) => (value ? value : undefined))
  .pipe(httpsUrl.optional());

/** Images are served from /public; paths only, no traversal. */
const publicPath = z
  .string()
  .trim()
  .regex(
    /^\/(?!.*\.\.)[A-Za-z0-9._\-/]+\.(?:jpe?g|png|webp|avif|svg)$/i,
    "Use a path in /public, e.g. /projects/name/shot.jpg.",
  );

const slug = z
  .string()
  .trim()
  .min(2, "At least 2 characters.")
  .max(80)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Lower-case letters, numbers and single hyphens only.",
  );

const year = z.coerce.number().int("Whole year.").min(2000).max(2100);

/** "May 2026", the format the résumé uses. */
const monthYear = z
  .string()
  .trim()
  .regex(
    /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/,
    'Write it as "Month YYYY", e.g. "May 2026".',
  );

// ---------------------------------------------------------------- vocabularies

export const categoryIds = categories.map((category) => category.id) as [
  CategoryId,
  ...CategoryId[],
];
export const provenances = [
  "personal",
  "internship",
  "employment",
  "team",
  "assessment",
  "course",
] as const satisfies readonly Provenance[];
export const contactKinds = ["email", "github", "linkedin", "phone"] as const;
export const nodeKinds = [
  "service",
  "store",
  "queue",
  "external",
  "ui",
] as const;
export const edgeKinds = ["sync", "async"] as const;

const techSlug = z.enum(techSlugs as [TechSlug, ...TechSlug[]], {
  error: "Unknown technology.",
});
const techList = z
  .array(techSlug)
  .max(30)
  .transform((items) => [...new Set(items)]);
const categoryId = z.enum(categoryIds, { error: "Unknown category." });

// ---------------------------------------------------------------- profile and lists

export const profileSchema = z.object({
  name: text(80),
  role: text(80),
  focus: text(120),
  description: text(300),
  location: optionalText(80),
  availability: optionalText(120),
  resumeUrl: optionalHttpsUrl,
  heroHeadline: text(120),
  heroIntro: text(400),
  aboutParagraphs: lines(800, 8).pipe(
    z.array(z.string()).min(1, "Write at least one paragraph."),
  ),
  portrait: z
    .object({
      src: publicPath,
      alt: text(160),
      width: z.coerce.number().int().min(1).max(10000),
      height: z.coerce.number().int().min(1).max(10000),
    })
    .nullable(),
});
export type ProfileInput = z.input<typeof profileSchema>;
export type ProfileData = z.output<typeof profileSchema>;

export const contactLinkSchema = z
  .object({
    kind: z.enum(contactKinds),
    label: text(40),
    handle: text(120),
    href: text(300),
  })
  .superRefine((link, ctx) => {
    const ok =
      link.kind === "email"
        ? /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(link.href)
        : link.kind === "phone"
          ? /^tel:\+[0-9]{7,15}$/.test(link.href)
          : httpsUrl.safeParse(link.href).success;
    if (!ok) {
      ctx.addIssue({
        code: "custom",
        path: ["href"],
        message:
          link.kind === "email"
            ? "Use mailto:name@example.com."
            : link.kind === "phone"
              ? "Use tel: with the international number, e.g. tel:+2348000000000."
              : "Use a full https:// address.",
      });
    }
  });

export const principleSchema = z.object({ title: text(120), body: text(600) });

export const focusAreaSchema = z.object({
  title: text(80),
  body: text(400),
  projectSlugs: z.array(slug).max(8),
});

const roleSchema = z
  .object({
    title: text(120),
    start: monthYear,
    end: monthYear.nullable(),
    location: text(80),
    highlights: lines(400, 10),
  })
  .refine(
    (role) =>
      role.end === null || toMonthIndex(role.end) >= toMonthIndex(role.start),
    {
      path: ["end"],
      message: "The end date is before the start date.",
    },
  );

export const organisationSchema = z.object({
  name: text(120),
  projectSlugs: z.array(slug).max(12),
  roles: z.array(roleSchema).min(1, "Add at least one role.").max(10),
});
export type OrganisationInput = z.input<typeof organisationSchema>;

export const educationSchema = z.object({
  institution: text(120),
  qualification: text(120),
  location: text(80),
  start: monthYear,
  end: monthYear,
});

export const certificationSchema = z.object({
  name: text(120),
  issuer: text(80),
  url: optionalHttpsUrl,
});

// ---------------------------------------------------------------- projects

const imageSchema = z.object({
  src: publicPath,
  alt: text(300),
  width: z.coerce.number().int().min(1).max(10000),
  height: z.coerce.number().int().min(1).max(10000),
  caption: optionalText(200),
});

const nodeId = z
  .string()
  .trim()
  .regex(
    /^[a-z][a-z0-9-]*$/,
    "Node ids are lower-case words joined by hyphens.",
  );

const architectureNodeSchema = z.object({
  id: nodeId,
  kind: z.enum(nodeKinds),
  title: text(40),
  short: optionalText(14),
  detail: optionalText(40),
  detailIsCode: z.boolean().optional(),
});

export const architectureSchema = z
  .object({
    summary: text(300),
    caption: text(300),
    description: lines(1200, 6),
    flow: z
      .array(
        architectureNodeSchema.extend({ via: z.enum(edgeKinds).optional() }),
      )
      .min(2, "The main flow needs at least two nodes.")
      .max(8, "At most eight nodes in the main flow."),
    branches: z
      .array(
        z.object({
          from: nodeId,
          node: architectureNodeSchema,
          via: z.enum(edgeKinds),
          direction: z.enum(["out", "in"]).optional(),
        }),
      )
      .max(6)
      .optional(),
    preview: z.tuple([nodeId, nodeId, nodeId]).optional(),
  })
  .superRefine((spec, ctx) => {
    const flowIds = spec.flow.map((node) => node.id);
    const allIds = [
      ...flowIds,
      ...(spec.branches ?? []).map((branch) => branch.node.id),
    ];
    const seen = new Set<string>();
    for (const id of allIds) {
      if (seen.has(id))
        ctx.addIssue({
          code: "custom",
          path: ["flow"],
          message: `Node id "${id}" is used twice.`,
        });
      seen.add(id);
    }
    (spec.branches ?? []).forEach((branch, index) => {
      if (!flowIds.includes(branch.from)) {
        ctx.addIssue({
          code: "custom",
          path: ["branches", index, "from"],
          message: `"${branch.from}" isn't a node in the main flow.`,
        });
      }
    });
    spec.preview?.forEach((id, index) => {
      if (!flowIds.includes(id)) {
        ctx.addIssue({
          code: "custom",
          path: ["preview", index],
          message: `"${id}" isn't a node in the main flow.`,
        });
      }
    });
  });

const summaryWithItems = z
  .object({ summary: text(600), items: lines(300, 12) })
  .optional()
  .nullable()
  .transform((value) => value ?? undefined);

export const projectSchema = z
  .object({
    slug,
    title: text(100),
    shortDescription: text(220),
    fullDescription: lines(1500, 6).pipe(
      z.array(z.string()).min(1, "Write at least one overview paragraph."),
    ),
    kind: text(60),
    primaryCategory: categoryId.nullable(),
    categories: z
      .array(categoryId)
      .max(6)
      .transform((items) => [...new Set(items)]),
    featured: z.boolean(),
    published: z.boolean(),
    year,
    provenance: z
      .enum(provenances)
      .optional()
      .nullable()
      .transform((value) => value ?? undefined),
    provenanceNote: optionalText(300),
    role: optionalText(120),
    inProgress: z.boolean(),

    coverImage: imageSchema.nullable(),
    screenshots: z.array(imageSchema).max(12),

    repositoryUrl: optionalHttpsUrl,
    relatedRepositories: z
      .array(z.object({ label: text(40), url: httpsUrl }))
      .max(8),
    liveUrl: optionalHttpsUrl,
    liveNote: optionalText(200),
    relatedProjects: z.array(z.object({ slug, label: text(80) })).max(6),

    technologies: techList.refine(
      (items) => items.length > 0,
      "Pick at least one headline technology.",
    ),
    programmingLanguages: techList,
    frameworks: techList,
    databases: techList,
    messaging: techList,
    infrastructure: techList,
    developerTools: techList,
    integrations: techList,

    engineeringConcepts: lines(40, 12).transform((items) =>
      items.map((item) => item.toLowerCase()),
    ),
    keyFeatures: lines(300, 16),
    problem: optionalText(1200),
    solution: optionalText(1200),
    architecture: architectureSchema.nullable(),
    challenges: z
      .array(
        z.object({
          title: text(100),
          problem: text(800),
          approach: text(1500),
          evidence: z
            .array(z.object({ path: text(200), url: optionalHttpsUrl }))
            .max(6),
        }),
      )
      .max(10),
    engineeringDecisions: z
      .array(
        z.object({
          title: text(120),
          decision: text(1200),
          reference: z
            .object({ label: text(40), url: optionalHttpsUrl })
            .nullable()
            .optional()
            .transform((value) => value ?? undefined),
        }),
      )
      .max(12),
    testing: summaryWithItems,
    deployment: summaryWithItems,
    limitations: lines(400, 10),
    confidentialityNotes: optionalText(600),
  })
  .superRefine((project, ctx) => {
    if (
      project.primaryCategory &&
      !project.categories.includes(project.primaryCategory)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["primaryCategory"],
        message: "The primary category must also be ticked under Categories.",
      });
    }
    if (
      project.relatedProjects.some((related) => related.slug === project.slug)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["relatedProjects"],
        message: "A project can't be related to itself.",
      });
    }
  });
export type ProjectInput = z.input<typeof projectSchema>;
export type ProjectData = z.output<typeof projectSchema>;

// ---------------------------------------------------------------- helpers

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toMonthIndex(value: string): number {
  const [month, yearPart] = value.split(" ");
  return Number(yearPart) * 12 + months.indexOf(month ?? "");
}

/** Field errors keyed by dotted path ("roles.0.end"), the shape the admin forms read. */
export type FieldErrors = Record<string, string>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    errors[key] ??= issue.message;
  }
  return errors;
}
