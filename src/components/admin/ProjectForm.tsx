"use client";

import Link from "next/link";
import { useState } from "react";

import { deleteProjectAction, saveProjectAction } from "@/app/admin/actions";
import type { ProjectFormValues } from "@/lib/content/mappers";

import {
  CheckboxField,
  ConfirmButton,
  Fieldset,
  FormShell,
  LinesField,
  PickerField,
  Repeater,
  SelectField,
  TextAreaField,
  TextField,
  useAdminForm,
} from "./form";
import { ImagePreview } from "./ImagePreview";

type Option = { value: string; label: string };

export type ProjectFormOptions = {
  technologies: readonly Option[];
  categories: readonly Option[];
  provenances: readonly Option[];
  projects: readonly Option[];
};

type Image = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};
const blankImage = (): Image => ({
  src: "",
  alt: "",
  width: 0,
  height: 0,
  caption: "",
});

const techFields = [
  [
    "technologies",
    "Headline technologies",
    "The few shown on cards and at the top of the case study. At least one.",
  ],
  ["programmingLanguages", "Languages", undefined],
  ["frameworks", "Frameworks", undefined],
  ["databases", "Databases", undefined],
  ["messaging", "Messaging and jobs", undefined],
  ["infrastructure", "Infrastructure", undefined],
  ["developerTools", "Developer tools and testing", undefined],
  ["integrations", "Third-party services", undefined],
] as const;

const architectureTemplate = {
  summary: "",
  caption: "",
  description: [""],
  flow: [
    { id: "client", kind: "ui", title: "Client" },
    { id: "api", kind: "service", title: "API", via: "sync" },
    { id: "db", kind: "store", title: "PostgreSQL", via: "sync" },
  ],
  branches: [],
};

export function ProjectForm({
  id,
  initial,
  options,
}: {
  id: string | null;
  initial: ProjectFormValues;
  options: ProjectFormOptions;
}) {
  const form = useAdminForm(
    initial,
    (values) => saveProjectAction(id, values),
    {
      onCreated: id ? undefined : (createdId) => `/admin/projects/${createdId}`,
    },
  );
  const { values, set, error, errorsUnder } = form;
  const relatedChoices = options.projects.filter(
    (project) => project.value !== values.slug,
  );

  return (
    <FormShell
      form={form as never}
      submitLabel={id ? "Save project" : "Create project"}
      aside={
        id ? (
          <>
            {initial.published && (
              <Link
                href={`/projects/${initial.slug}`}
                target="_blank"
                className="text-small text-act"
              >
                View on site
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
            )}
            <ConfirmButton
              label="Delete"
              title={`Delete "${initial.title}"?`}
              body="The project and its case study are removed from the site. This can't be undone. To hide it instead, untick Published."
              confirmLabel="Delete project"
              onConfirm={() => deleteProjectAction(id)}
              redirectTo="/admin/projects"
            />
          </>
        ) : undefined
      }
    >
      <SectionNav />

      <Fieldset
        id="basics"
        legend="Basics"
        description="What a visitor sees on the project card."
      >
        <TextField
          label="Title"
          value={values.title}
          onChange={(v) => set("title", v)}
          error={error("title")}
        />
        <TextField
          label="Slug"
          mono
          value={values.slug}
          onChange={(v) => set("slug", v)}
          error={error("slug")}
          hint={`The address: /projects/${values.slug || "…"}. Renaming it updates links from other records.`}
        />
        <TextField
          label="Kind"
          value={values.kind}
          onChange={(v) => set("kind", v)}
          error={error("kind")}
          hint='e.g. "Backend service", "Operator console".'
        />
        <TextField
          label="Year"
          type="number"
          value={values.year}
          onChange={(v) => set("year", v)}
          error={error("year")}
        />
        <TextAreaField
          label="Short description"
          rows={2}
          value={values.shortDescription}
          onChange={(v) => set("shortDescription", v)}
          error={error("shortDescription")}
          hint="One or two sentences for the card and search results."
        />
        <LinesField
          label="Overview"
          paragraphs
          rows={8}
          value={values.fullDescription}
          onChange={(v) => set("fullDescription", v)}
          error={error("fullDescription")}
        />
        <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:gap-8">
          <CheckboxField
            label="Published"
            checked={values.published}
            onChange={(v) => set("published", v)}
            hint="Drafts are only visible here."
          />
          <CheckboxField
            label="Featured"
            checked={values.featured}
            onChange={(v) => set("featured", v)}
            hint="Shown in Selected work on the home page."
          />
          <CheckboxField
            label="In progress"
            checked={values.inProgress}
            onChange={(v) => set("inProgress", v)}
            hint='Adds an "In progress" label.'
          />
        </div>
      </Fieldset>

      <Fieldset
        id="origin"
        legend="Category and origin"
        description="Where it's filed, and where the work came from."
      >
        <PickerField
          label="Categories"
          value={values.categories}
          options={options.categories}
          onChange={(v) => set("categories", v)}
          error={error("categories")}
        />
        <SelectField
          label="Primary category"
          value={values.primaryCategory}
          options={options.categories.filter((option) =>
            values.categories.includes(option.value as never),
          )}
          allowEmpty="None"
          onChange={(v) => set("primaryCategory", v)}
          error={error("primaryCategory")}
          hint="Chosen from the ticked categories."
        />
        <SelectField
          label="Provenance"
          value={values.provenance}
          options={options.provenances}
          allowEmpty="Not shown"
          onChange={(v) => set("provenance", v)}
          error={error("provenance")}
          hint='Course work must be marked "Course project".'
        />
        <TextField
          label="My role"
          value={values.role}
          onChange={(v) => set("role", v)}
          error={error("role")}
          hint="Optional, e.g. for team work."
        />
        <TextAreaField
          label="Provenance note"
          rows={2}
          value={values.provenanceNote}
          onChange={(v) => set("provenanceNote", v)}
          error={error("provenanceNote")}
          hint="Who else worked on it, or the context it was built in."
        />
        <TextAreaField
          label="Confidentiality note"
          rows={2}
          value={values.confidentialityNotes}
          onChange={(v) => set("confidentialityNotes", v)}
          error={error("confidentialityNotes")}
          hint={`e.g. "Code is private; described with the employer's permission."`}
        />
      </Fieldset>

      <Fieldset id="links" legend="Links">
        <TextField
          label="Repository"
          type="url"
          value={values.repositoryUrl}
          onChange={(v) => set("repositoryUrl", v)}
          error={error("repositoryUrl")}
          hint="https:// only. Leave empty for private code."
        />
        <TextField
          label="Live site"
          type="url"
          value={values.liveUrl}
          onChange={(v) => set("liveUrl", v)}
          error={error("liveUrl")}
        />
        <TextField
          label="Note under the live link"
          value={values.liveNote}
          onChange={(v) => set("liveNote", v)}
          error={error("liveNote")}
          wide
        />
        <Repeater
          legend="Other repositories"
          items={values.relatedRepositories}
          onChange={(v) => set("relatedRepositories", v)}
          blank={() => ({ label: "", url: "" })}
          itemLabel={(item) => item.label}
          errors={errorsUnder("relatedRepositories")}
          max={8}
          render={(item, index) => (
            <>
              <TextField
                label="Label"
                value={item.label}
                onChange={(v) => set(`relatedRepositories.${index}.label`, v)}
                error={error(`relatedRepositories.${index}.label`)}
              />
              <TextField
                label="URL"
                type="url"
                value={item.url}
                onChange={(v) => set(`relatedRepositories.${index}.url`, v)}
                error={error(`relatedRepositories.${index}.url`)}
              />
            </>
          )}
        />
        <Repeater
          legend="Related projects"
          items={values.relatedProjects}
          onChange={(v) => set("relatedProjects", v)}
          blank={() => ({ slug: "", label: "" })}
          itemLabel={(item) =>
            item.label ||
            options.projects.find((p) => p.value === item.slug)?.label ||
            ""
          }
          errors={errorsUnder("relatedProjects")}
          max={6}
          render={(item, index) => (
            <>
              <SelectField
                label="Project"
                value={item.slug || null}
                options={relatedChoices}
                allowEmpty="Choose…"
                onChange={(v) => set(`relatedProjects.${index}.slug`, v ?? "")}
                error={
                  error(`relatedProjects.${index}.slug`) ??
                  error("relatedProjects")
                }
              />
              <TextField
                label="How it relates"
                value={item.label}
                onChange={(v) => set(`relatedProjects.${index}.label`, v)}
                error={error(`relatedProjects.${index}.label`)}
                hint='e.g. "Its operator console".'
              />
            </>
          )}
        />
      </Fieldset>

      <Fieldset
        id="tech"
        legend="Technologies"
        description="Logos and names come from the technology registry in code. Use the arrow to reorder."
      >
        {techFields.map(([field, label, hint]) => (
          <PickerField
            key={field}
            label={label}
            hint={hint}
            value={values[field]}
            options={options.technologies}
            onChange={(v) => set(field, v)}
            error={error(field) ?? errorsUnder(field)[0]}
          />
        ))}
      </Fieldset>

      <Fieldset id="story" legend="Case study">
        <TextAreaField
          label="The problem"
          rows={4}
          value={values.problem}
          onChange={(v) => set("problem", v)}
          error={error("problem")}
        />
        <TextAreaField
          label="The solution"
          rows={4}
          value={values.solution}
          onChange={(v) => set("solution", v)}
          error={error("solution")}
        />
        <LinesField
          label="Key features"
          rows={6}
          value={values.keyFeatures}
          onChange={(v) => set("keyFeatures", v)}
          error={error("keyFeatures") ?? errorsUnder("keyFeatures")[0]}
        />
        <LinesField
          label="Engineering concepts"
          rows={4}
          value={values.engineeringConcepts}
          onChange={(v) => set("engineeringConcepts", v)}
          error={
            error("engineeringConcepts") ??
            errorsUnder("engineeringConcepts")[0]
          }
          hint="Short tags, one per line, e.g. idempotency. Only list what the code really does."
        />
        <Repeater
          legend="Hard problems solved"
          items={values.challenges}
          onChange={(v) => set("challenges", v)}
          blank={() => ({ title: "", problem: "", approach: "", evidence: [] })}
          itemLabel={(item) => item.title}
          errors={errorsUnder("challenges")}
          max={10}
          render={(item, index) => (
            <>
              <TextField
                label="Title"
                wide
                value={item.title}
                onChange={(v) => set(`challenges.${index}.title`, v)}
                error={error(`challenges.${index}.title`)}
              />
              <TextAreaField
                label="Problem"
                rows={3}
                value={item.problem}
                onChange={(v) => set(`challenges.${index}.problem`, v)}
                error={error(`challenges.${index}.problem`)}
              />
              <TextAreaField
                label="Approach"
                rows={4}
                value={item.approach}
                onChange={(v) => set(`challenges.${index}.approach`, v)}
                error={error(`challenges.${index}.approach`)}
              />
              <Repeater
                legend="Evidence (files in the repository)"
                items={item.evidence}
                onChange={(v) => set(`challenges.${index}.evidence`, v)}
                blank={() => ({ path: "", url: "" })}
                itemLabel={(evidence) => evidence.path}
                max={6}
                render={(evidence, evidenceIndex) => (
                  <>
                    <TextField
                      label="Path"
                      mono
                      value={evidence.path}
                      onChange={(v) =>
                        set(
                          `challenges.${index}.evidence.${evidenceIndex}.path`,
                          v,
                        )
                      }
                      error={error(
                        `challenges.${index}.evidence.${evidenceIndex}.path`,
                      )}
                    />
                    <TextField
                      label="Link"
                      type="url"
                      value={evidence.url}
                      onChange={(v) =>
                        set(
                          `challenges.${index}.evidence.${evidenceIndex}.url`,
                          v,
                        )
                      }
                      error={error(
                        `challenges.${index}.evidence.${evidenceIndex}.url`,
                      )}
                    />
                  </>
                )}
              />
            </>
          )}
        />
        <Repeater
          legend="Engineering decisions"
          items={values.engineeringDecisions}
          onChange={(v) => set("engineeringDecisions", v)}
          blank={() => ({ title: "", decision: "", reference: null })}
          itemLabel={(item) => item.title}
          errors={errorsUnder("engineeringDecisions")}
          max={12}
          render={(item, index) => (
            <>
              <TextField
                label="Title"
                wide
                value={item.title}
                onChange={(v) => set(`engineeringDecisions.${index}.title`, v)}
                error={error(`engineeringDecisions.${index}.title`)}
              />
              <TextAreaField
                label="Decision and why"
                rows={4}
                value={item.decision}
                onChange={(v) =>
                  set(`engineeringDecisions.${index}.decision`, v)
                }
                error={error(`engineeringDecisions.${index}.decision`)}
              />
              <div className="md:col-span-2">
                <CheckboxField
                  label="Link to a write-up (ADR, doc)"
                  checked={item.reference !== null}
                  onChange={(on) =>
                    set(
                      `engineeringDecisions.${index}.reference`,
                      on ? { label: "ADR", url: "" } : null,
                    )
                  }
                />
              </div>
              {item.reference && (
                <>
                  <TextField
                    label="Link text"
                    value={item.reference.label}
                    onChange={(v) =>
                      set(`engineeringDecisions.${index}.reference.label`, v)
                    }
                    error={error(
                      `engineeringDecisions.${index}.reference.label`,
                    )}
                  />
                  <TextField
                    label="URL"
                    type="url"
                    value={item.reference.url}
                    onChange={(v) =>
                      set(`engineeringDecisions.${index}.reference.url`, v)
                    }
                    error={error(`engineeringDecisions.${index}.reference.url`)}
                    hint="Optional."
                  />
                </>
              )}
            </>
          )}
        />
        {(["testing", "deployment"] as const).map((field) => {
          const block = values[field];
          const title = field === "testing" ? "Testing" : "Deployment";
          return (
            <div key={field} className="space-y-4 md:col-span-2">
              <CheckboxField
                label={`Include a ${title} section`}
                checked={block !== null}
                onChange={(on) =>
                  set(field, on ? { summary: "", items: [] } : null)
                }
              />
              {block && (
                <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
                  <TextAreaField
                    label={`${title} summary`}
                    rows={2}
                    value={block.summary}
                    onChange={(v) => set(`${field}.summary`, v)}
                    error={error(`${field}.summary`)}
                  />
                  <LinesField
                    label={`${title} details`}
                    rows={4}
                    value={block.items}
                    onChange={(v) => set(`${field}.items`, v)}
                    error={errorsUnder(`${field}.items`)[0]}
                  />
                </div>
              )}
            </div>
          );
        })}
        <LinesField
          label="Limitations"
          rows={4}
          value={values.limitations}
          onChange={(v) => set("limitations", v)}
          error={error("limitations") ?? errorsUnder("limitations")[0]}
          hint="What it doesn't do yet. One per line."
        />
      </Fieldset>

      <Fieldset
        id="architecture"
        legend="Architecture diagram"
        description="Drawn on the case study page, and three nodes on the card. Edited as JSON."
      >
        <ArchitectureEditor
          value={values.architecture}
          onChange={(v) => set("architecture", v)}
          errors={form.errorEntriesUnder("architecture")}
        />
      </Fieldset>

      <Fieldset
        id="images"
        legend="Images"
        description="Paths to files in /public. Upload by adding the file to the repository."
      >
        <div className="md:col-span-2">
          <CheckboxField
            label="Cover image"
            checked={values.coverImage !== null}
            onChange={(on) => set("coverImage", on ? blankImage() : null)}
          />
        </div>
        {values.coverImage && (
          <ImageFields
            prefix="coverImage"
            image={values.coverImage}
            set={set}
            error={error}
          />
        )}
        <Repeater
          legend="Screenshots"
          items={values.screenshots}
          onChange={(v) => set("screenshots", v)}
          blank={blankImage}
          itemLabel={(item) => item.caption || item.src}
          errors={errorsUnder("screenshots")}
          max={12}
          render={(item, index) => (
            <ImageFields
              prefix={`screenshots.${index}`}
              image={item}
              set={set}
              error={error}
            />
          )}
        />
      </Fieldset>
    </FormShell>
  );
}

function SectionNav() {
  const sections = [
    ["basics", "Basics"],
    ["origin", "Origin"],
    ["links", "Links"],
    ["tech", "Technologies"],
    ["story", "Case study"],
    ["architecture", "Architecture"],
    ["images", "Images"],
  ];
  return (
    <nav aria-label="Form sections" className="-mt-4">
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-small">
        {sections.map(([anchor, label]) => (
          <li key={anchor}>
            <a
              href={`#${anchor}`}
              className="inline-flex min-h-8 items-center text-ink-muted hover:text-ink"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ImageFields({
  prefix,
  image,
  set,
  error,
}: {
  prefix: string;
  image: Image;
  set: (path: string, value: unknown) => void;
  error: (path: string) => string | undefined;
}) {
  return (
    <>
      <TextField
        label="Path"
        mono
        value={image.src}
        onChange={(v) => set(`${prefix}.src`, v)}
        error={error(`${prefix}.src`)}
        hint="e.g. /projects/ledger/console.png"
      />
      <TextField
        label="Description (alt text)"
        value={image.alt}
        onChange={(v) => set(`${prefix}.alt`, v)}
        error={error(`${prefix}.alt`)}
      />
      <TextField
        label="Width (px)"
        type="number"
        value={image.width || ""}
        onChange={(v) => set(`${prefix}.width`, Number(v))}
        error={error(`${prefix}.width`)}
      />
      <TextField
        label="Height (px)"
        type="number"
        value={image.height || ""}
        onChange={(v) => set(`${prefix}.height`, Number(v))}
        error={error(`${prefix}.height`)}
      />
      <TextField
        label="Caption"
        wide
        value={image.caption}
        onChange={(v) => set(`${prefix}.caption`, v)}
        error={error(`${prefix}.caption`)}
      />
      <ImagePreview
        src={image.src}
        alt={image.alt}
        onSize={(width, height) => {
          set(`${prefix}.width`, width);
          set(`${prefix}.height`, height);
        }}
      />
    </>
  );
}

/**
 * The diagram is a small nested structure (flow, branches, preview), so it is edited as JSON
 * with a live syntax check. Shape rules (unique ids, branches from real nodes) are checked
 * on save and reported here with their path.
 */
function ArchitectureEditor({
  value,
  onChange,
  errors,
}: {
  value: unknown;
  onChange: (value: unknown) => void;
  /** [path, message] pairs, e.g. ["architecture.branches.0.from", "…"]. */
  errors: [string, string][];
}) {
  const [text, setText] = useState(() =>
    value ? JSON.stringify(value, null, 2) : "",
  );
  const [syntaxError, setSyntaxError] = useState<string | null>(null);

  if (value === null && text === "") {
    return (
      <div className="md:col-span-2">
        <p className="text-small text-ink-muted">
          No diagram. Projects without one show a plain card.
        </p>
        <button
          type="button"
          onClick={() => {
            setText(JSON.stringify(architectureTemplate, null, 2));
            onChange(structuredClone(architectureTemplate));
          }}
          className="mt-3 inline-flex min-h-9 items-center rounded-control border border-line-strong px-3 text-caption font-semibold hover:bg-raised"
        >
          Add a diagram
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 md:col-span-2">
      <TextAreaField
        label="Diagram JSON"
        mono
        rows={18}
        value={text}
        error={syntaxError ?? undefined}
        hint='Node kinds: service, store, queue, external, ui. Edges ("via"): sync or async. "preview" lists three flow node ids for the card.'
        onChange={(next) => {
          setText(next);
          if (next.trim() === "") {
            setSyntaxError(null);
            onChange(null);
            return;
          }
          try {
            onChange(JSON.parse(next));
            setSyntaxError(null);
          } catch (cause) {
            setSyntaxError(`Not valid JSON yet: ${(cause as Error).message}`);
            // Keep the last text so saving reports the problem rather than silently dropping the diagram.
            onChange(next);
          }
        }}
      />
      {errors.length > 0 && (
        <ul
          role="list"
          aria-label="Diagram problems"
          className="space-y-1 text-caption text-fault"
        >
          {errors.map(([path, message]) => (
            <li key={path}>
              <code className="font-mono">
                {path.replace(/^architecture\.?/, "") || "diagram"}
              </code>
              : {message}
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={() => {
          setText("");
          setSyntaxError(null);
          onChange(null);
        }}
        className="inline-flex min-h-9 items-center rounded-control border border-line-strong px-3 text-caption font-semibold text-fault hover:bg-raised"
      >
        Remove the diagram
      </button>
    </div>
  );
}
