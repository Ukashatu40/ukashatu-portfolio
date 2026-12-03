import { describe, expect, it } from "vitest";

import { contentFromFiles } from "./files";
import { toProject, toProjectInput } from "./mappers";
import {
  contactLinkSchema,
  organisationSchema,
  projectSchema,
  toFieldErrors,
} from "./schema";

const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const content = contentFromFiles();

describe("project round trip", () => {
  it.each(content.projects.map((project) => [project.slug, project] as const))(
    "%s survives form values → validation → rendering unchanged",
    (_slug, project) => {
      const parsed = projectSchema.parse(toProjectInput(project, true));
      expect(plain(toProject(parsed, project.order))).toEqual(plain(project));
    },
  );
});

describe("project validation", () => {
  const base = () => toProjectInput(content.projects[0]!, true);

  it("rejects an unknown technology", () => {
    const result = projectSchema.safeParse({
      ...base(),
      frameworks: ["not-a-tech"],
    });
    expect(result.success).toBe(false);
    expect(toFieldErrors(result.error!)).toHaveProperty("frameworks.0");
  });

  it("requires the primary category to be one of the ticked categories", () => {
    const result = projectSchema.safeParse({
      ...base(),
      primaryCategory: "frontend",
      categories: ["backend"],
    });
    expect(toFieldErrors(result.error!)).toHaveProperty("primaryCategory");
  });

  it("rejects image paths outside /public and path traversal", () => {
    const image = {
      src: "/../secret.png",
      alt: "x",
      width: 1,
      height: 1,
      caption: "",
    };
    expect(
      projectSchema.safeParse({ ...base(), coverImage: image }).success,
    ).toBe(false);
    const remote = { ...image, src: "https://example.com/a.png" };
    expect(
      projectSchema.safeParse({ ...base(), coverImage: remote }).success,
    ).toBe(false);
  });

  it("only accepts https links", () => {
    expect(
      projectSchema.safeParse({ ...base(), liveUrl: "javascript:alert(1)" })
        .success,
    ).toBe(false);
    expect(
      projectSchema.safeParse({ ...base(), liveUrl: "http://example.com" })
        .success,
    ).toBe(false);
  });

  it("rejects architecture branches that hang off a missing node", () => {
    const project = base();
    const architecture = project.architecture!;
    const result = projectSchema.safeParse({
      ...project,
      architecture: {
        ...architecture,
        branches: [
          {
            from: "nope",
            via: "sync",
            node: { id: "extra", kind: "service", title: "Extra" },
          },
        ],
      },
    });
    expect(toFieldErrors(result.error!)).toHaveProperty(
      "architecture.branches.0.from",
    );
  });

  it("treats empty optional fields as not set", () => {
    const parsed = projectSchema.parse({
      ...base(),
      liveUrl: "",
      liveNote: "  ",
    });
    expect(parsed.liveUrl).toBeUndefined();
    expect(parsed.liveNote).toBeUndefined();
  });
});

describe("other schemas", () => {
  it("checks contact links per kind", () => {
    expect(
      contactLinkSchema.safeParse({
        kind: "email",
        label: "Email",
        handle: "a@b.co",
        href: "mailto:a@b.co",
      }).success,
    ).toBe(true);
    expect(
      contactLinkSchema.safeParse({
        kind: "email",
        label: "Email",
        handle: "a@b.co",
        href: "https://b.co",
      }).success,
    ).toBe(false);
    expect(
      contactLinkSchema.safeParse({
        kind: "phone",
        label: "Phone",
        handle: "x",
        href: "tel:+2348000000000",
      }).success,
    ).toBe(true);
  });

  it("rejects a role that ends before it starts", () => {
    const result = organisationSchema.safeParse({
      name: "Acme",
      projectSlugs: [],
      roles: [
        {
          title: "Engineer",
          start: "May 2026",
          end: "January 2026",
          location: "Remote",
          highlights: [],
        },
      ],
    });
    expect(toFieldErrors(result.error!)).toHaveProperty("roles.0.end");
  });

  it("requires Month YYYY dates", () => {
    const result = organisationSchema.safeParse({
      name: "Acme",
      projectSlugs: [],
      roles: [
        {
          title: "Engineer",
          start: "05/2026",
          end: null,
          location: "Remote",
          highlights: [],
        },
      ],
    });
    expect(result.success).toBe(false);
  });
});
