"use client";

import {
  deleteOrganisationAction,
  saveOrganisationAction,
} from "@/app/admin/actions";

import {
  CheckboxField,
  ConfirmButton,
  Fieldset,
  FormShell,
  LinesField,
  PickerField,
  Repeater,
  TextField,
  useAdminForm,
} from "./form";

type Role = {
  title: string;
  start: string;
  end: string | null;
  location: string;
  highlights: string[];
};
export type OrganisationValues = {
  name: string;
  projectSlugs: string[];
  roles: Role[];
};

export function OrganisationForm({
  id,
  initial,
  projects,
}: {
  id: string | null;
  initial: OrganisationValues;
  projects: readonly { value: string; label: string }[];
}) {
  const form = useAdminForm(
    initial,
    (values) => saveOrganisationAction(id, values),
    {
      onCreated: id
        ? undefined
        : (createdId) => `/admin/experience/${createdId}`,
    },
  );
  const { values, set, error, errorsUnder } = form;

  return (
    <FormShell
      form={form as never}
      submitLabel={id ? "Save" : "Add to Experience"}
      aside={
        id ? (
          <ConfirmButton
            label="Delete"
            title={`Delete "${initial.name}"?`}
            body="The organisation and all its roles are removed from Experience. This can't be undone."
            confirmLabel="Delete"
            onConfirm={() => deleteOrganisationAction(id)}
            redirectTo="/admin/experience"
          />
        ) : undefined
      }
    >
      <Fieldset legend="Organisation">
        <TextField
          label="Name"
          wide
          value={values.name}
          onChange={(v) => set("name", v)}
          error={error("name")}
        />
        <PickerField
          label="Projects from this work"
          value={values.projectSlugs}
          options={projects}
          onChange={(v) => set("projectSlugs", v)}
          error={error("projectSlugs") ?? errorsUnder("projectSlugs")[0]}
          hint="Linked under the organisation in Experience."
        />
      </Fieldset>

      <Fieldset
        legend="Roles"
        description='Most recent first. Dates as "Month YYYY", only as written on your CV.'
      >
        <Repeater
          legend="Roles"
          items={values.roles}
          onChange={(v) => set("roles", v)}
          blank={() => ({
            title: "",
            start: "",
            end: null,
            location: "",
            highlights: [],
          })}
          itemLabel={(role) => role.title}
          errors={errorsUnder("roles")}
          max={10}
          render={(role, index) => (
            <>
              <TextField
                label="Title"
                value={role.title}
                onChange={(v) => set(`roles.${index}.title`, v)}
                error={error(`roles.${index}.title`)}
              />
              <TextField
                label="Location"
                value={role.location}
                onChange={(v) => set(`roles.${index}.location`, v)}
                error={error(`roles.${index}.location`)}
                hint='e.g. "Kano, Nigeria" or "Remote".'
              />
              <TextField
                label="Start"
                value={role.start}
                placeholder="May 2026"
                onChange={(v) => set(`roles.${index}.start`, v)}
                error={error(`roles.${index}.start`)}
              />
              <div className="flex flex-col gap-3">
                <CheckboxField
                  label="Current role"
                  checked={role.end === null}
                  onChange={(on) => set(`roles.${index}.end`, on ? null : "")}
                />
                {role.end !== null && (
                  <TextField
                    label="End"
                    value={role.end}
                    placeholder="December 2026"
                    onChange={(v) => set(`roles.${index}.end`, v)}
                    error={error(`roles.${index}.end`)}
                  />
                )}
              </div>
              <LinesField
                label="Highlights"
                rows={5}
                value={role.highlights}
                onChange={(v) => set(`roles.${index}.highlights`, v)}
                error={errorsUnder(`roles.${index}.highlights`)[0]}
                hint="One per line. Only what you can stand behind in an interview: no invented metrics."
              />
            </>
          )}
        />
      </Fieldset>
    </FormShell>
  );
}
