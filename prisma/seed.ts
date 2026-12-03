/**
 * Loads the content files (src/content) into the database.
 *
 *   npm run db:seed            seeds an empty database; refuses if content already exists
 *   npm run db:seed -- --reset replaces all content with the files (admin edits are lost)
 *
 * Every record goes through the same schemas as the admin, so the seed also proves the
 * files are valid. Sessions and the audit log are never touched, except for one entry
 * recording the seed itself.
 */
import { existsSync } from "node:fs";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";
import { contentFromFiles } from "../src/lib/content/files";
import { toProjectInput } from "../src/lib/content/mappers";
import { projectRowData } from "../src/lib/content/rows";
import {
  certificationSchema,
  contactLinkSchema,
  educationSchema,
  focusAreaSchema,
  organisationSchema,
  principleSchema,
  profileSchema,
  projectSchema,
} from "../src/lib/content/schema";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const reset = process.argv.includes("--reset");
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error(
    "DATABASE_URL isn't set. Copy .env.example to .env.local first.",
  );
  process.exit(1);
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

async function main() {
  const content = contentFromFiles();

  const existing = await db.profile.count();
  if (existing > 0 && !reset) {
    console.log(
      "The database already has content; nothing changed. Use --reset to replace it with the files.",
    );
    return;
  }

  // Validate everything before writing anything.
  const profile = profileSchema.parse({
    name: content.profile.name,
    role: content.profile.role,
    focus: content.profile.focus,
    description: content.profile.description,
    location: content.profile.location ?? "",
    availability: content.profile.availability ?? "",
    resumeUrl: content.profile.resumeUrl ?? "",
    heroHeadline: content.profile.hero.headline,
    heroIntro: content.profile.hero.intro,
    aboutParagraphs: [...content.profile.about.paragraphs],
    portrait: content.profile.portrait,
  });
  const contactLinks = content.contactLinks.map((link) =>
    contactLinkSchema.parse(link),
  );
  const principles = content.principles.map((item) =>
    principleSchema.parse(item),
  );
  const focusAreas = content.focusAreas.map((area) =>
    focusAreaSchema.parse({
      title: area.title,
      body: area.body,
      projectSlugs: [...area.projects],
    }),
  );
  const organisations = content.experience.map((entry) =>
    organisationSchema.parse({
      name: entry.organisation,
      projectSlugs: [...(entry.projects ?? [])],
      roles: entry.roles.map((role) => ({
        ...role,
        highlights: [...role.highlights],
      })),
    }),
  );
  const education = content.education.map((entry) =>
    educationSchema.parse(entry),
  );
  const certifications = content.certifications.map((cert) =>
    certificationSchema.parse({ ...cert, url: cert.url ?? "" }),
  );
  const projects = content.projects.map((project) => ({
    position: project.order,
    data: projectSchema.parse(toProjectInput(project, true)),
  }));

  await db.$transaction(async (tx) => {
    if (reset) {
      await tx.role.deleteMany();
      await tx.organisation.deleteMany();
      await tx.project.deleteMany();
      await tx.contactLink.deleteMany();
      await tx.principle.deleteMany();
      await tx.focusArea.deleteMany();
      await tx.education.deleteMany();
      await tx.certification.deleteMany();
      await tx.profile.deleteMany();
    }

    await tx.profile.create({
      data: {
        id: 1,
        name: profile.name,
        role: profile.role,
        focus: profile.focus,
        description: profile.description,
        location: profile.location ?? null,
        availability: profile.availability ?? null,
        resumeUrl: profile.resumeUrl ?? null,
        heroHeadline: profile.heroHeadline,
        heroIntro: profile.heroIntro,
        aboutParagraphs: profile.aboutParagraphs,
        portraitSrc: profile.portrait?.src ?? null,
        portraitAlt: profile.portrait?.alt ?? null,
        portraitWidth: profile.portrait?.width ?? null,
        portraitHeight: profile.portrait?.height ?? null,
      },
    });
    await tx.contactLink.createMany({
      data: contactLinks.map((link, position) => ({ ...link, position })),
    });
    await tx.principle.createMany({
      data: principles.map((item, position) => ({ ...item, position })),
    });
    await tx.focusArea.createMany({
      data: focusAreas.map((area, position) => ({ ...area, position })),
    });
    for (const [position, organisation] of organisations.entries()) {
      await tx.organisation.create({
        data: {
          name: organisation.name,
          projectSlugs: organisation.projectSlugs,
          position,
          roles: {
            create: organisation.roles.map((role, rolePosition) => ({
              ...role,
              position: rolePosition,
            })),
          },
        },
      });
    }
    await tx.education.createMany({
      data: education.map((entry, position) => ({ ...entry, position })),
    });
    await tx.certification.createMany({
      data: certifications.map((cert, position) => ({
        ...cert,
        url: cert.url ?? null,
        position,
      })),
    });
    // One query for all projects: against a remote database every statement is a network round trip.
    await tx.project.createMany({
      data: projects.map((project) => ({ ...projectRowData(project.data), position: project.position })),
    });
    await tx.auditLog.create({
      data: {
        actor: "seed",
        action: reset ? "reset" : "seed",
        entity: "content",
        summary: `${reset ? "Replaced all content with" : "Loaded"} the content files: ${projects.length} projects, ${organisations.length} organisations`,
      },
    });
  }, { maxWait: 10_000, timeout: 60_000 });

  console.log(
    `Seeded ${projects.length} projects, ${organisations.length} organisations, ${certifications.length} certifications.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
