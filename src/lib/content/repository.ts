import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/lib/db";
import type { ContactKind } from "@/types/content";
import type { Project } from "@/types/project";

import { type ProjectFormValues, toProject, toProjectInput } from "./mappers";
import { json, jsonOrNull, projectRowData } from "./rows";
import { sortForDisplay } from "./order";
import {
  certificationSchema,
  contactLinkSchema,
  educationSchema,
  focusAreaSchema,
  organisationSchema,
  principleSchema,
  profileSchema,
  projectSchema,
} from "./schema";
import type { SiteContent } from "./types";

type Db = ReturnType<typeof getDb>;
type Tx = Prisma.TransactionClient;

/** Thrown for problems the admin should see as a message (bad reference, missing record). */
export class ContentError extends Error {
  constructor(
    message: string,
    readonly field?: string,
  ) {
    super(message);
  }
}

// ======================================================================= reads

type ProjectRow = Awaited<ReturnType<Db["project"]["findMany"]>>[number];

/** A stored project row in the shape the schema validates (and the admin form edits). */
export function rowToProjectInput(row: ProjectRow) {
  return {
    slug: row.slug,
    title: row.title,
    shortDescription: row.shortDescription,
    fullDescription: row.fullDescription,
    kind: row.kind,
    primaryCategory: row.primaryCategory,
    categories: row.categories,
    featured: row.featured,
    published: row.published,
    year: row.year,
    provenance: row.provenance,
    provenanceNote: row.provenanceNote ?? "",
    role: row.authorRole ?? "",
    inProgress: row.inProgress,
    coverImage: row.coverImage,
    screenshots: row.screenshots,
    repositoryUrl: row.repositoryUrl ?? "",
    relatedRepositories: row.relatedRepositories,
    liveUrl: row.liveUrl ?? "",
    liveNote: row.liveNote ?? "",
    relatedProjects: row.relatedProjects,
    technologies: row.technologies,
    programmingLanguages: row.programmingLanguages,
    frameworks: row.frameworks,
    databases: row.databases,
    messaging: row.messaging,
    infrastructure: row.infrastructure,
    developerTools: row.developerTools,
    integrations: row.integrations,
    engineeringConcepts: row.engineeringConcepts,
    keyFeatures: row.keyFeatures,
    problem: row.problem ?? "",
    solution: row.solution ?? "",
    architecture: row.architecture,
    challenges: row.challenges,
    engineeringDecisions: row.engineeringDecisions,
    testing: row.testing,
    deployment: row.deployment,
    limitations: row.limitations,
    confidentialityNotes: row.confidentialityNotes ?? "",
  };
}

/**
 * Parses a stored row. Rows only get in through validated writes, so a failure here means
 * someone edited the database by hand; that project is skipped instead of breaking the site.
 */
function parseProjectRow(row: ProjectRow): Project | null {
  const parsed = projectSchema.safeParse(rowToProjectInput(row));
  if (!parsed.success) {
    console.error(
      `[content] Skipping project "${row.slug}": stored data fails validation.`,
      parsed.error.issues,
    );
    return null;
  }
  return toProject(parsed.data, row.position);
}

export async function loadContentFromDatabase(): Promise<SiteContent | null> {
  const db = getDb();
  const [
    profile,
    contactLinks,
    principles,
    focusAreas,
    organisations,
    education,
    certifications,
    projectRows,
  ] = await Promise.all([
    db.profile.findUnique({ where: { id: 1 } }),
    db.contactLink.findMany({ orderBy: { position: "asc" } }),
    db.principle.findMany({ orderBy: { position: "asc" } }),
    db.focusArea.findMany({ orderBy: { position: "asc" } }),
    db.organisation.findMany({
      orderBy: { position: "asc" },
      include: { roles: { orderBy: { position: "asc" } } },
    }),
    db.education.findMany({ orderBy: { position: "asc" } }),
    db.certification.findMany({ orderBy: { position: "asc" } }),
    db.project.findMany({
      where: { published: true },
      orderBy: { position: "asc" },
    }),
  ]);

  // An empty database (migrated but not seeded) falls back to the files.
  if (!profile) return null;

  const projects = sortForDisplay(
    projectRows.map(parseProjectRow).filter((project) => project !== null),
  );

  return {
    profile: {
      name: profile.name,
      role: profile.role,
      focus: profile.focus,
      description: profile.description,
      location: profile.location,
      availability: profile.availability,
      resumeUrl: profile.resumeUrl,
      hero: { headline: profile.heroHeadline, intro: profile.heroIntro },
      about: { paragraphs: profile.aboutParagraphs },
      portrait:
        profile.portraitSrc && profile.portraitWidth && profile.portraitHeight
          ? {
              src: profile.portraitSrc,
              alt: profile.portraitAlt ?? profile.name,
              width: profile.portraitWidth,
              height: profile.portraitHeight,
            }
          : null,
    },
    contactLinks: contactLinks.map((link) => ({
      kind: link.kind as ContactKind,
      label: link.label,
      handle: link.handle,
      href: link.href,
    })),
    principles: principles.map(({ title, body }) => ({ title, body })),
    focusAreas: focusAreas.map(({ title, body, projectSlugs }) => ({
      title,
      body,
      projects: projectSlugs,
    })),
    experience: organisations.map((organisation) => ({
      organisation: organisation.name,
      projects: organisation.projectSlugs,
      roles: organisation.roles.map((role) => ({
        title: role.title,
        start: role.start,
        end: role.end,
        location: role.location,
        highlights: role.highlights,
      })),
    })),
    education: education.map(
      ({ institution, qualification, location, start, end }) => ({
        institution,
        qualification,
        location,
        start,
        end,
      }),
    ),
    certifications: certifications.map(({ name, issuer, url }) => ({
      name,
      issuer,
      url: url ?? undefined,
    })),
    projects,
    updatedAt: profile.contentUpdatedAt.toISOString(),
    source: "database",
  };
}

// ---------------------------------------------------------------- admin reads

export async function adminOverview() {
  const db = getDb();
  const [projects, published, organisations, certifications, recent] =
    await Promise.all([
      db.project.count(),
      db.project.count({ where: { published: true } }),
      db.organisation.count(),
      db.certification.count(),
      db.auditLog.findMany({ orderBy: { at: "desc" }, take: 8 }),
    ]);
  return { projects, published, organisations, certifications, recent };
}

export async function adminProjects() {
  return getDb().project.findMany({
    orderBy: { position: "asc" },
    select: {
      id: true,
      slug: true,
      title: true,
      published: true,
      featured: true,
      primaryCategory: true,
      provenance: true,
      year: true,
      updatedAt: true,
    },
  });
}

export async function adminProject(id: string) {
  const row = await getDb().project.findUnique({ where: { id } });
  if (!row) return null;
  const parsed = projectSchema.safeParse(rowToProjectInput(row));
  // A row edited by hand outside the admin may not parse; open it as stored so it can be fixed.
  const values = parsed.success
    ? toProjectInput(toProject(parsed.data, row.position), row.published)
    : (rowToProjectInput(row) as unknown as ProjectFormValues);
  return { id: row.id, values, updatedAt: row.updatedAt };
}

/** Slugs and titles for pickers (related projects, focus areas, experience). */
export async function projectOptions() {
  return getDb().project.findMany({
    orderBy: { position: "asc" },
    select: { slug: true, title: true, published: true },
  });
}

export async function adminProfile() {
  return getDb().profile.findUnique({ where: { id: 1 } });
}

export async function adminOrganisations() {
  return getDb().organisation.findMany({
    orderBy: { position: "asc" },
    include: { roles: { orderBy: { position: "asc" } } },
  });
}

export async function adminOrganisation(id: string) {
  return getDb().organisation.findUnique({
    where: { id },
    include: { roles: { orderBy: { position: "asc" } } },
  });
}

export async function adminAuditLog(page: number, pageSize = 50) {
  const db = getDb();
  const [entries, total] = await Promise.all([
    db.auditLog.findMany({
      orderBy: { at: "desc" },
      skip: page * pageSize,
      take: pageSize,
    }),
    db.auditLog.count(),
  ]);
  return { entries, total, pageSize };
}

// ======================================================================= writes

export type Actor = { login: string };

async function audit(
  tx: Tx,
  actor: Actor,
  entry: {
    action: string;
    entity: string;
    entityId?: string;
    summary: string;
    before?: unknown;
    after?: unknown;
  },
) {
  await tx.auditLog.create({
    data: {
      actor: actor.login,
      action: entry.action,
      entity: entry.entity,
      entityId: entry.entityId,
      summary: entry.summary,
      before: entry.before === undefined ? undefined : jsonOrNull(entry.before),
      after: entry.after === undefined ? undefined : jsonOrNull(entry.after),
    },
  });
}

async function touch(tx: Tx) {
  await tx.profile.updateMany({
    where: { id: 1 },
    data: { contentUpdatedAt: new Date() },
  });
}

/** Every slug in `slugs` must name an existing project (published or not). */
async function assertProjectsExist(
  tx: Tx,
  slugs: readonly string[],
  field: string,
) {
  if (slugs.length === 0) return;
  const found = await tx.project.findMany({
    where: { slug: { in: [...slugs] } },
    select: { slug: true },
  });
  const known = new Set(found.map((project) => project.slug));
  const missing = slugs.filter((slug) => !known.has(slug));
  if (missing.length > 0) {
    throw new ContentError(
      `No project with the slug ${missing.map((slug) => `"${slug}"`).join(", ")}.`,
      field,
    );
  }
}

// ---------------------------------------------------------------- profile

export async function saveProfile(actor: Actor, input: unknown) {
  const data = profileSchema.parse(input);
  const db = getDb();
  await db.$transaction(async (tx) => {
    const before = await tx.profile.findUnique({ where: { id: 1 } });
    const values = {
      name: data.name,
      role: data.role,
      focus: data.focus,
      description: data.description,
      location: data.location ?? null,
      availability: data.availability ?? null,
      resumeUrl: data.resumeUrl ?? null,
      heroHeadline: data.heroHeadline,
      heroIntro: data.heroIntro,
      aboutParagraphs: data.aboutParagraphs,
      portraitSrc: data.portrait?.src ?? null,
      portraitAlt: data.portrait?.alt ?? null,
      portraitWidth: data.portrait?.width ?? null,
      portraitHeight: data.portrait?.height ?? null,
      contentUpdatedAt: new Date(),
    };
    const after = await tx.profile.upsert({
      where: { id: 1 },
      create: { id: 1, ...values },
      update: values,
    });
    await audit(tx, actor, {
      action: "update",
      entity: "profile",
      entityId: "1",
      summary: "Updated the profile",
      before,
      after,
    });
  });
}

// ---------------------------------------------------------------- simple ordered lists

/**
 * The flat, ordered collections. Each has a schema, a Prisma model and a label for the log.
 * Kept as one table of definitions so create, update, delete and reorder behave identically.
 */
export const listEntities = {
  contactLink: {
    label: "contact link",
    schema: contactLinkSchema,
    describe: (d: { label: string }) => d.label,
  },
  principle: {
    label: "principle",
    schema: principleSchema,
    describe: (d: { title: string }) => d.title,
  },
  focusArea: {
    label: "focus area",
    schema: focusAreaSchema,
    describe: (d: { title: string }) => d.title,
  },
  education: {
    label: "education entry",
    schema: educationSchema,
    describe: (d: { qualification: string }) => d.qualification,
  },
  certification: {
    label: "certification",
    schema: certificationSchema,
    describe: (d: { name: string }) => d.name,
  },
} as const;
export type ListEntity = keyof typeof listEntities;

/** Prisma delegates share the methods used here; this narrows them to one callable shape. */
type ListDelegate = {
  findMany(
    args: object,
  ): Promise<Array<{ id: string; position: number } & Record<string, unknown>>>;
  findUnique(
    args: object,
  ): Promise<
    ({ id: string; position: number } & Record<string, unknown>) | null
  >;
  create(args: object): Promise<{ id: string } & Record<string, unknown>>;
  update(args: object): Promise<{ id: string } & Record<string, unknown>>;
  delete(args: object): Promise<unknown>;
  aggregate(args: object): Promise<{ _max: { position: number | null } }>;
};
function delegate(tx: Tx | Db, entity: ListEntity): ListDelegate {
  return tx[entity] as unknown as ListDelegate;
}

export async function listItems(entity: ListEntity) {
  return delegate(getDb(), entity).findMany({ orderBy: { position: "asc" } });
}

export async function listItem(entity: ListEntity, id: string) {
  return delegate(getDb(), entity).findUnique({ where: { id } });
}

function parseListItem(entity: ListEntity, input: unknown) {
  const data = listEntities[entity].schema.parse(input) as Record<
    string,
    unknown
  >;
  // Optional fields arrive as undefined; the database spells "not set" as null.
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      value === undefined ? null : value,
    ]),
  );
}

export async function createListItem(
  actor: Actor,
  entity: ListEntity,
  input: unknown,
) {
  const data = parseListItem(entity, input);
  return getDb().$transaction(async (tx) => {
    if (entity === "focusArea")
      await assertProjectsExist(
        tx,
        data.projectSlugs as string[],
        "projectSlugs",
      );
    const table = delegate(tx, entity);
    const { _max } = await table.aggregate({ _max: { position: true } });
    const created = await table.create({
      data: { ...data, position: (_max.position ?? -1) + 1 },
    });
    await audit(tx, actor, {
      action: "create",
      entity,
      entityId: created.id,
      summary: `Added the ${listEntities[entity].label} "${describe(entity, data)}"`,
      after: created,
    });
    await touch(tx);
    return created.id;
  });
}

export async function updateListItem(
  actor: Actor,
  entity: ListEntity,
  id: string,
  input: unknown,
) {
  const data = parseListItem(entity, input);
  await getDb().$transaction(async (tx) => {
    if (entity === "focusArea")
      await assertProjectsExist(
        tx,
        data.projectSlugs as string[],
        "projectSlugs",
      );
    const table = delegate(tx, entity);
    const before = await table.findUnique({ where: { id } });
    if (!before)
      throw new ContentError(
        `That ${listEntities[entity].label} no longer exists.`,
      );
    const after = await table.update({ where: { id }, data });
    await audit(tx, actor, {
      action: "update",
      entity,
      entityId: id,
      summary: `Edited the ${listEntities[entity].label} "${describe(entity, data)}"`,
      before,
      after,
    });
    await touch(tx);
  });
}

export async function deleteListItem(
  actor: Actor,
  entity: ListEntity,
  id: string,
) {
  await getDb().$transaction(async (tx) => {
    const table = delegate(tx, entity);
    const before = await table.findUnique({ where: { id } });
    if (!before) return;
    await table.delete({ where: { id } });
    await audit(tx, actor, {
      action: "delete",
      entity,
      entityId: id,
      summary: `Deleted the ${listEntities[entity].label} "${describe(entity, before)}"`,
      before,
    });
    await touch(tx);
  });
}

function describe(entity: ListEntity, data: Record<string, unknown>): string {
  return (
    listEntities[entity].describe as (d: Record<string, unknown>) => string
  )(data);
}

/** Swaps an item with its neighbour. Positions stay unique and gap-tolerant. */
async function swapPosition(
  tx: Tx,
  table: ListDelegate,
  id: string,
  direction: "up" | "down",
  scope: Record<string, unknown> = {},
): Promise<boolean> {
  const items = await table.findMany({
    where: scope,
    orderBy: { position: "asc" },
  });
  const index = items.findIndex((item) => item.id === id);
  const neighbour = items[direction === "up" ? index - 1 : index + 1];
  const current = items[index];
  if (!current || !neighbour) return false;
  await table.update({
    where: { id: current.id },
    data: { position: neighbour.position },
  });
  await table.update({
    where: { id: neighbour.id },
    data: { position: current.position },
  });
  return true;
}

export async function moveListItem(
  actor: Actor,
  entity: ListEntity,
  id: string,
  direction: "up" | "down",
) {
  await getDb().$transaction(async (tx) => {
    const moved = await swapPosition(tx, delegate(tx, entity), id, direction);
    if (!moved) return;
    await audit(tx, actor, {
      action: "reorder",
      entity,
      entityId: id,
      summary: `Moved a ${listEntities[entity].label} ${direction}`,
    });
    await touch(tx);
  });
}

// ---------------------------------------------------------------- experience

export async function saveOrganisation(
  actor: Actor,
  id: string | null,
  input: unknown,
) {
  const data = organisationSchema.parse(input);
  return getDb().$transaction(async (tx) => {
    await assertProjectsExist(tx, data.projectSlugs, "projectSlugs");
    const before = id
      ? await tx.organisation.findUnique({
          where: { id },
          include: { roles: true },
        })
      : null;
    if (id && !before)
      throw new ContentError("That organisation no longer exists.");

    let organisationId = id;
    if (organisationId) {
      await tx.organisation.update({
        where: { id: organisationId },
        data: { name: data.name, projectSlugs: data.projectSlugs },
      });
      // Roles are edited as one list; replacing them keeps their order exactly as submitted.
      await tx.role.deleteMany({ where: { organisationId } });
    } else {
      const { _max } = await tx.organisation.aggregate({
        _max: { position: true },
      });
      const created = await tx.organisation.create({
        data: {
          name: data.name,
          projectSlugs: data.projectSlugs,
          position: (_max.position ?? -1) + 1,
        },
      });
      organisationId = created.id;
    }
    await tx.role.createMany({
      data: data.roles.map((role, position) => ({
        ...role,
        organisationId: organisationId as string,
        position,
      })),
    });

    const after = await tx.organisation.findUnique({
      where: { id: organisationId },
      include: { roles: true },
    });
    await audit(tx, actor, {
      action: id ? "update" : "create",
      entity: "organisation",
      entityId: organisationId,
      summary: `${id ? "Edited" : "Added"} the experience at ${data.name}`,
      before,
      after,
    });
    await touch(tx);
    return organisationId;
  });
}

export async function deleteOrganisation(actor: Actor, id: string) {
  await getDb().$transaction(async (tx) => {
    const before = await tx.organisation.findUnique({
      where: { id },
      include: { roles: true },
    });
    if (!before) return;
    await tx.organisation.delete({ where: { id } });
    await audit(tx, actor, {
      action: "delete",
      entity: "organisation",
      entityId: id,
      summary: `Deleted the experience at ${before.name}`,
      before,
    });
    await touch(tx);
  });
}

export async function moveOrganisation(
  actor: Actor,
  id: string,
  direction: "up" | "down",
) {
  await getDb().$transaction(async (tx) => {
    const moved = await swapPosition(
      tx,
      tx.organisation as unknown as ListDelegate,
      id,
      direction,
    );
    if (!moved) return;
    await audit(tx, actor, {
      action: "reorder",
      entity: "organisation",
      entityId: id,
      summary: `Moved an organisation ${direction}`,
    });
    await touch(tx);
  });
}

// ---------------------------------------------------------------- projects

/** Where a project is referenced from, so a delete or rename can't leave dangling links. */
async function projectReferences(tx: Tx, slug: string) {
  const [relatedFrom, focusAreas, organisations] = await Promise.all([
    tx.project.findMany({
      where: { slug: { not: slug } },
      select: { id: true, slug: true, title: true, relatedProjects: true },
    }),
    tx.focusArea.findMany({ where: { projectSlugs: { has: slug } } }),
    tx.organisation.findMany({ where: { projectSlugs: { has: slug } } }),
  ]);
  const projects = relatedFrom.filter((project) =>
    (project.relatedProjects as { slug: string }[]).some(
      (related) => related.slug === slug,
    ),
  );
  return { projects, focusAreas, organisations };
}

export async function saveProject(
  actor: Actor,
  id: string | null,
  input: unknown,
) {
  const data = projectSchema.parse(input);
  return getDb().$transaction(async (tx) => {
    const clash = await tx.project.findUnique({
      where: { slug: data.slug },
      select: { id: true },
    });
    if (clash && clash.id !== id)
      throw new ContentError(
        `Another project already uses the slug "${data.slug}".`,
        "slug",
      );
    await assertProjectsExist(
      tx,
      data.relatedProjects.map((related) => related.slug),
      "relatedProjects",
    );

    if (!id) {
      const { _max } = await tx.project.aggregate({ _max: { position: true } });
      const created = await tx.project.create({
        data: { ...projectRowData(data), position: (_max.position ?? -1) + 1 },
      });
      await audit(tx, actor, {
        action: "create",
        entity: "project",
        entityId: created.id,
        summary: `Added the project "${data.title}"`,
        after: created,
      });
      await touch(tx);
      return created.id;
    }

    const before = await tx.project.findUnique({ where: { id } });
    if (!before) throw new ContentError("That project no longer exists.");
    const after = await tx.project.update({
      where: { id },
      data: projectRowData(data),
    });

    // A renamed slug is carried into every record that links to the project.
    if (before.slug !== data.slug) {
      const refs = await projectReferences(tx, before.slug);
      for (const project of refs.projects) {
        const related = (
          project.relatedProjects as { slug: string; label: string }[]
        ).map((item) =>
          item.slug === before.slug ? { ...item, slug: data.slug } : item,
        );
        await tx.project.update({
          where: { id: project.id },
          data: { relatedProjects: json(related) },
        });
      }
      for (const area of refs.focusAreas) {
        await tx.focusArea.update({
          where: { id: area.id },
          data: {
            projectSlugs: area.projectSlugs.map((s) =>
              s === before.slug ? data.slug : s,
            ),
          },
        });
      }
      for (const organisation of refs.organisations) {
        await tx.organisation.update({
          where: { id: organisation.id },
          data: {
            projectSlugs: organisation.projectSlugs.map((s) =>
              s === before.slug ? data.slug : s,
            ),
          },
        });
      }
    }

    await audit(tx, actor, {
      action: "update",
      entity: "project",
      entityId: id,
      summary:
        before.slug !== data.slug
          ? `Edited "${data.title}" and renamed ${before.slug} → ${data.slug}`
          : `Edited the project "${data.title}"`,
      before,
      after,
    });
    await touch(tx);
    return id;
  });
}

export async function setProjectFlag(
  actor: Actor,
  id: string,
  flag: "published" | "featured",
  value: boolean,
) {
  await getDb().$transaction(async (tx) => {
    const before = await tx.project.findUnique({
      where: { id },
      select: { title: true },
    });
    if (!before) throw new ContentError("That project no longer exists.");
    await tx.project.update({ where: { id }, data: { [flag]: value } });
    const verb =
      flag === "published"
        ? value
          ? "Published"
          : "Unpublished"
        : value
          ? "Featured"
          : "Stopped featuring";
    await audit(tx, actor, {
      action: "update",
      entity: "project",
      entityId: id,
      summary: `${verb} "${before.title}"`,
    });
    await touch(tx);
  });
}

export async function moveProject(
  actor: Actor,
  id: string,
  direction: "up" | "down",
) {
  await getDb().$transaction(async (tx) => {
    const moved = await swapPosition(
      tx,
      tx.project as unknown as ListDelegate,
      id,
      direction,
    );
    if (!moved) return;
    await audit(tx, actor, {
      action: "reorder",
      entity: "project",
      entityId: id,
      summary: `Moved a project ${direction}`,
    });
    await touch(tx);
  });
}

export async function deleteProject(actor: Actor, id: string) {
  await getDb().$transaction(async (tx) => {
    const before = await tx.project.findUnique({ where: { id } });
    if (!before) return;
    const refs = await projectReferences(tx, before.slug);
    const where = [
      ...refs.projects.map((project) => `the project "${project.title}"`),
      ...refs.focusAreas.map((area) => `the focus area "${area.title}"`),
      ...refs.organisations.map(
        (organisation) => `the experience at ${organisation.name}`,
      ),
    ];
    if (where.length > 0) {
      throw new ContentError(
        `"${before.title}" is linked from ${where.join(", ")}. Remove those links first, or unpublish it instead.`,
      );
    }
    await tx.project.delete({ where: { id } });
    await audit(tx, actor, {
      action: "delete",
      entity: "project",
      entityId: id,
      summary: `Deleted the project "${before.title}"`,
      before,
    });
    await touch(tx);
  });
}

// ---------------------------------------------------------------- sign-in records

export async function recordSignIn(
  actor: Actor,
  outcome: "signed-in" | "denied" | "signed-out",
  detail: string,
) {
  await getDb().auditLog.create({
    data: {
      actor: actor.login,
      action: outcome,
      entity: "session",
      summary: detail,
    },
  });
}
