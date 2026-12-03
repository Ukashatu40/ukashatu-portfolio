"use client";

import { saveProfileAction } from "@/app/admin/actions";

import {
  CheckboxField,
  Fieldset,
  FormShell,
  LinesField,
  TextAreaField,
  TextField,
  useAdminForm,
} from "./form";
import { ImagePreview } from "./ImagePreview";

type Values = {
  name: string;
  role: string;
  focus: string;
  description: string;
  location: string;
  availability: string;
  resumeUrl: string;
  heroHeadline: string;
  heroIntro: string;
  aboutParagraphs: string[];
  portrait: { src: string; alt: string; width: number; height: number } | null;
};

export function ProfileForm({ initial }: { initial: Values }) {
  const form = useAdminForm(initial, saveProfileAction);
  const { values, set, error } = form;

  return (
    <FormShell form={form as never}>
      <Fieldset
        legend="Identity"
        description="Used in the header, footer, page titles and share images."
      >
        <TextField
          label="Name"
          value={values.name}
          onChange={(v) => set("name", v)}
          error={error("name")}
        />
        <TextField
          label="Role"
          value={values.role}
          onChange={(v) => set("role", v)}
          error={error("role")}
          hint='e.g. "Full-stack software engineer"'
        />
        <TextField
          label="Focus"
          value={values.focus}
          onChange={(v) => set("focus", v)}
          error={error("focus")}
          hint="Shown in the footer after the role."
        />
        <TextField
          label="Location"
          value={values.location}
          onChange={(v) => set("location", v)}
          error={error("location")}
          hint="Leave empty to hide."
        />
        <TextAreaField
          label="Site description"
          value={values.description}
          onChange={(v) => set("description", v)}
          error={error("description")}
          rows={2}
          hint="The search-result and share-card description."
        />
        <TextField
          label="Availability"
          value={values.availability}
          onChange={(v) => set("availability", v)}
          error={error("availability")}
          hint='Optional line above the hero headline, e.g. "Open to backend roles". Empty hides it.'
        />
        <TextField
          label="Résumé link"
          type="url"
          value={values.resumeUrl}
          onChange={(v) => set("resumeUrl", v)}
          error={error("resumeUrl")}
          hint="https:// link. Empty hides the Résumé buttons."
        />
      </Fieldset>

      <Fieldset legend="Hero">
        <TextField
          label="Headline"
          value={values.heroHeadline}
          onChange={(v) => set("heroHeadline", v)}
          error={error("heroHeadline")}
          wide
        />
        <TextAreaField
          label="Introduction"
          value={values.heroIntro}
          onChange={(v) => set("heroIntro", v)}
          error={error("heroIntro")}
          rows={3}
        />
      </Fieldset>

      <Fieldset legend="About">
        <LinesField
          label="Paragraphs"
          paragraphs
          rows={10}
          value={values.aboutParagraphs}
          onChange={(v) => set("aboutParagraphs", v)}
          error={error("aboutParagraphs")}
        />
        <div className="md:col-span-2">
          <CheckboxField
            label="Show a portrait"
            checked={values.portrait !== null}
            onChange={(on) =>
              set(
                "portrait",
                on ? { src: "", alt: values.name, width: 0, height: 0 } : null,
              )
            }
          />
        </div>
        {values.portrait && (
          <>
            <TextField
              label="Image path"
              mono
              value={values.portrait.src}
              onChange={(v) => set("portrait.src", v)}
              error={error("portrait.src")}
              hint="A file in /public, e.g. /portrait.jpg."
            />
            <TextField
              label="Description (alt text)"
              value={values.portrait.alt}
              onChange={(v) => set("portrait.alt", v)}
              error={error("portrait.alt")}
            />
            <TextField
              label="Width (px)"
              type="number"
              value={values.portrait.width || ""}
              onChange={(v) => set("portrait.width", Number(v))}
              error={error("portrait.width")}
            />
            <TextField
              label="Height (px)"
              type="number"
              value={values.portrait.height || ""}
              onChange={(v) => set("portrait.height", Number(v))}
              error={error("portrait.height")}
            />
            <ImagePreview
              src={values.portrait.src}
              alt={values.portrait.alt}
              onSize={(w, h) => {
                set("portrait.width", w);
                set("portrait.height", h);
              }}
            />
          </>
        )}
      </Fieldset>
    </FormShell>
  );
}
