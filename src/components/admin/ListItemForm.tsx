"use client";

import { deleteListItemAction, saveListItemAction } from "@/app/admin/actions";
import type { ListEntity } from "@/lib/content/repository";

import {
  ConfirmButton,
  Fieldset,
  FormShell,
  PickerField,
  SelectField,
  TextAreaField,
  TextField,
  useAdminForm,
} from "./form";

type Values = Record<string, unknown>;

const contactKindOptions = [
  { value: "email", label: "Email" },
  { value: "github", label: "GitHub" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "phone", label: "Phone" },
] as const;

const hrefHint: Record<string, string> = {
  email: "mailto:name@example.com",
  phone: "tel:+234… (international format)",
  github: "https://github.com/…",
  linkedin: "https://www.linkedin.com/in/…",
};

export function ListItemForm({
  list,
  entity,
  noun,
  id,
  initial,
  projects,
}: {
  list: string;
  entity: ListEntity;
  noun: string;
  id: string | null;
  initial: Values;
  projects: readonly { value: string; label: string }[];
}) {
  const form = useAdminForm(
    initial,
    (values) => saveListItemAction(entity, id, values),
    {
      onCreated: id ? undefined : () => `/admin/lists/${list}`,
    },
  );
  const { values, set, error, errorsUnder } = form;
  const str = (key: string) => (values[key] as string | null | undefined) ?? "";
  const field = (
    key: string,
    label: string,
    extra: {
      hint?: string;
      placeholder?: string;
      type?: "url" | "email";
      wide?: boolean;
    } = {},
  ) => (
    <TextField
      key={key}
      label={label}
      value={str(key)}
      onChange={(v) => set(key, v)}
      error={error(key)}
      {...extra}
    />
  );

  return (
    <FormShell
      form={form as never}
      submitLabel={id ? "Save" : `Add ${noun}`}
      aside={
        id ? (
          <ConfirmButton
            label="Delete"
            title={`Delete this ${noun}?`}
            body="It is removed from the site. This can't be undone."
            confirmLabel="Delete"
            onConfirm={() => deleteListItemAction(entity, id)}
            redirectTo={`/admin/lists/${list}`}
          />
        ) : undefined
      }
    >
      <Fieldset legend={noun[0]!.toUpperCase() + noun.slice(1)}>
        {(entity === "principle" || entity === "focusArea") && (
          <>
            {field("title", "Title", { wide: true })}
            <TextAreaField
              label="Text"
              rows={4}
              value={str("body")}
              onChange={(v) => set("body", v)}
              error={error("body")}
            />
          </>
        )}
        {entity === "focusArea" && (
          <PickerField
            label="Projects that show it"
            value={(values.projectSlugs as string[]) ?? []}
            options={projects}
            onChange={(v) => set("projectSlugs", v)}
            error={error("projectSlugs") ?? errorsUnder("projectSlugs")[0]}
          />
        )}
        {entity === "education" && (
          <>
            {field("qualification", "Qualification")}
            {field("institution", "Institution")}
            {field("location", "Location")}
            <div aria-hidden="true" className="hidden md:block" />
            {field("start", "Start", { placeholder: "September 2019" })}
            {field("end", "End", {
              placeholder: "July 2024",
              hint: "Expected end date if still studying.",
            })}
          </>
        )}
        {entity === "certification" && (
          <>
            {field("name", "Name")}
            {field("issuer", "Issuer")}
            {field("url", "Verification link", {
              type: "url",
              wide: true,
              hint: "Optional, https:// only.",
            })}
          </>
        )}
        {entity === "contactLink" && (
          <>
            <SelectField
              label="Kind"
              value={str("kind")}
              options={contactKindOptions}
              onChange={(v) => set("kind", v ?? "email")}
              error={error("kind")}
            />
            {field("label", "Label", { placeholder: "Email" })}
            {field("handle", "Shown as", {
              hint: "The text visitors see, e.g. the address or @handle.",
            })}
            {field("href", "Link", { hint: hrefHint[str("kind")] })}
          </>
        )}
      </Fieldset>
    </FormShell>
  );
}
