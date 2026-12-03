"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  type FormEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
} from "react";

import type { ActionResult } from "@/app/admin/actions";
import { cn } from "@/lib/cn";

/**
 * Admin form toolkit. Forms keep their values as one object, submit it to a server action,
 * and show the action's field errors by dotted path ("roles.0.end") next to each field.
 */

// ======================================================================= state

type Path = string;

function setIn<T>(target: T, path: Path, value: unknown): T {
  const keys = path.split(".");
  const clone = (Array.isArray(target) ? [...target] : { ...target }) as Record<
    string,
    unknown
  >;
  const [head, ...rest] = keys;
  if (head === undefined) return target;
  clone[head] =
    rest.length === 0 ? value : setIn(clone[head] ?? {}, rest.join("."), value);
  return clone as T;
}

export type AdminForm<T> = {
  values: T;
  set: (path: Path, value: unknown) => void;
  replace: (values: T) => void;
  error: (path: Path) => string | undefined;
  /** Every error at or below a path, e.g. for a repeater item. */
  errorsUnder: (path: Path) => string[];
  errorEntriesUnder: (path: Path) => [string, string][];
  pending: boolean;
  dirty: boolean;
  status: { tone: "ok" | "error"; text: string } | null;
  onSubmit: (event: FormEvent) => void;
};

export function useAdminForm<T>(
  initial: T,
  save: (values: T) => Promise<ActionResult>,
  options: { onCreated?: (id: string) => string } = {},
): AdminForm<T> {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<AdminForm<T>["status"]>(null);
  const [dirty, setDirty] = useState(false);
  const [pending, startTransition] = useTransition();

  // Leaving with unsaved edits asks first.
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = useCallback((path: Path, value: unknown) => {
    setValues((current) => setIn(current, path, value));
    setDirty(true);
  }, []);

  const replace = useCallback((next: T) => {
    setValues(next);
    setDirty(true);
  }, []);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const formElement = event.currentTarget as HTMLFormElement;
    startTransition(async () => {
      const result = await save(values);
      if (result.ok) {
        setErrors({});
        setDirty(false);
        setStatus({ tone: "ok", text: result.message });
        if (result.id && options.onCreated)
          router.push(options.onCreated(result.id));
        else router.refresh();
      } else {
        setErrors(result.errors);
        // Once the fields have re-rendered with their messages, take keyboard focus to the first one.
        requestAnimationFrame(() => formElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
        const count = Object.keys(result.errors).length;
        setStatus({
          tone: "error",
          text:
            count > 1
              ? `${result.message} ${count} fields need attention.`
              : result.message,
        });
      }
    });
  };

  return {
    values,
    set,
    replace,
    error: (path) => errors[path],
    errorsUnder: (path) =>
      Object.entries(errors)
        .filter(([key]) => key === path || key.startsWith(`${path}.`))
        .map(([, message]) => message),
    errorEntriesUnder: (path) =>
      Object.entries(errors).filter(
        ([key]) => key === path || key.startsWith(`${path}.`),
      ),
    pending,
    dirty,
    status,
    onSubmit,
  };
}

// ======================================================================= layout

export function FormShell({
  form,
  children,
  submitLabel = "Save",
  aside,
}: {
  form: AdminForm<unknown>;
  children: ReactNode;
  submitLabel?: string;
  aside?: ReactNode;
}) {
  return (
    <form
      onSubmit={form.onSubmit}
      noValidate
      className="space-y-10"
      aria-busy={form.pending}
    >
      {children}
      <div className="sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center gap-3 border-t border-line bg-canvas/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <button
          type="submit"
          disabled={form.pending}
          className="inline-flex min-h-10 items-center rounded-control bg-act px-5 text-small font-semibold text-on-act transition-opacity duration-150 disabled:opacity-60"
        >
          {form.pending ? "Saving…" : submitLabel}
        </button>
        <p
          role={form.status?.tone === "error" ? "alert" : "status"}
          className={cn(
            "text-small",
            form.status?.tone === "error" ? "text-fault" : "text-ok",
          )}
        >
          {form.status?.text ??
            (form.dirty ? (
              <span className="text-ink-muted">Unsaved changes</span>
            ) : null)}
        </p>
        {aside && (
          <div className="ml-auto flex items-center gap-2">{aside}</div>
        )}
      </div>
    </form>
  );
}

export function Fieldset({
  id,
  legend,
  description,
  children,
}: {
  id?: string;
  legend: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <fieldset
      id={id}
      className="min-w-0 scroll-mt-6 rounded-card border border-line bg-surface p-4 sm:p-6"
    >
      <legend className="px-1 text-h3 font-semibold">{legend}</legend>
      {description && (
        <p className="mb-4 text-small text-ink-muted">{description}</p>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

// ======================================================================= fields

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  /** Spans both columns. */
  wide?: boolean;
  children: (props: {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: boolean;
  }) => ReactNode;
};

export function Field({ label, hint, error, wide, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div
      className={cn("flex min-w-0 flex-col gap-1.5", wide && "md:col-span-2")}
    >
      <label htmlFor={id} className="text-small font-semibold">
        {label}
      </label>
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
      })}
      {hint && (
        <p id={hintId} className="text-caption text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-caption text-fault">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClass =
  "w-full min-w-0 rounded-control border border-line-strong bg-canvas px-3 py-2 text-small text-ink placeholder:text-ink-muted/70 aria-invalid:border-fault";

export function TextField({
  label,
  value,
  onChange,
  error,
  hint,
  wide,
  type = "text",
  placeholder,
  mono,
}: {
  label: string;
  value: string | number | null | undefined;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  wide?: boolean;
  type?: "text" | "url" | "number" | "email";
  placeholder?: string;
  mono?: boolean;
}) {
  return (
    <Field label={label} hint={hint} error={error} wide={wide}>
      {(props) => (
        <input
          {...props}
          type={type}
          inputMode={type === "number" ? "numeric" : undefined}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={cn(inputClass, "min-h-10", mono && "font-mono")}
        />
      )}
    </Field>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  error,
  hint,
  rows = 4,
  wide = true,
  mono,
}: {
  label: string;
  value: string | null | undefined;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  rows?: number;
  wide?: boolean;
  mono?: boolean;
}) {
  return (
    <Field label={label} hint={hint} error={error} wide={wide}>
      {(props) => (
        <textarea
          {...props}
          rows={rows}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            inputClass,
            "resize-y leading-relaxed",
            mono && "font-mono text-caption",
          )}
        />
      )}
    </Field>
  );
}

/** A list of short strings, edited one per line (or one per blank-line-separated paragraph). */
export function LinesField({
  label,
  value,
  onChange,
  error,
  hint,
  paragraphs,
  rows = 4,
}: {
  label: string;
  value: readonly string[];
  onChange: (value: string[]) => void;
  error?: string;
  hint?: string;
  paragraphs?: boolean;
  rows?: number;
}) {
  const separator = paragraphs ? "\n\n" : "\n";
  // Keep the raw text locally so typing a trailing newline isn't swallowed.
  const [text, setText] = useState(value.join(separator));
  return (
    <TextAreaField
      label={label}
      value={text}
      rows={rows}
      error={error}
      hint={
        hint ??
        (paragraphs
          ? "Separate paragraphs with a blank line."
          : "One per line.")
      }
      onChange={(next) => {
        setText(next);
        onChange(
          next.split(paragraphs ? /\n\s*\n/ : /\n/).map((item) => item.trim()),
        );
      }}
    />
  );
}

export function SelectField<V extends string>({
  label,
  value,
  options,
  onChange,
  error,
  hint,
  allowEmpty,
}: {
  label: string;
  value: V | null | undefined;
  options: readonly { value: V; label: string }[];
  onChange: (value: V | null) => void;
  error?: string;
  hint?: string;
  allowEmpty?: string;
}) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(props) => (
        <select
          {...props}
          value={value ?? ""}
          onChange={(event) =>
            onChange(event.target.value ? (event.target.value as V) : null)
          }
          className={cn(inputClass, "min-h-10")}
        >
          {allowEmpty !== undefined && <option value="">{allowEmpty}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  hint?: string;
}) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="mt-0.5 size-5 shrink-0 accent-[var(--act)]"
      />
      <div>
        <label htmlFor={id} className="text-small font-semibold">
          {label}
        </label>
        {hint && (
          <p id={`${id}-hint`} className="text-caption text-ink-muted">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Multi-select from a fixed vocabulary (technologies, categories, projects). Chosen items
 * are listed in order and can be removed; a filter box narrows the options.
 */
export function PickerField({
  label,
  value,
  options,
  onChange,
  error,
  hint,
  wide = true,
}: {
  label: string;
  value: readonly string[];
  options: readonly { value: string; label: string; group?: string }[];
  onChange: (value: string[]) => void;
  error?: string;
  hint?: string;
  wide?: boolean;
}) {
  const [query, setQuery] = useState("");
  const labelFor = new Map(
    options.map((option) => [option.value, option.label]),
  );
  const available = options.filter(
    (option) =>
      !value.includes(option.value) &&
      option.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Field label={label} hint={hint} error={error} wide={wide}>
      {(props) => (
        <div className="space-y-2">
          <ul
            aria-label={`Selected: ${label}`}
            className="flex min-h-10 flex-wrap gap-1.5"
          >
            {value.length === 0 && (
              <li className="self-center text-caption text-ink-muted">
                None selected
              </li>
            )}
            {value.map((item, index) => (
              <li
                key={item}
                className="inline-flex items-center gap-1 rounded-control border border-line-strong bg-raised py-0.5 pr-0.5 pl-2 text-caption"
              >
                <span className={cn(!labelFor.has(item) && "text-fault")}>
                  {labelFor.get(item) ?? `${item} (unknown)`}
                </span>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => onChange(move(value, index, index - 1))}
                    className="grid size-7 place-items-center rounded-control hover:bg-surface"
                    aria-label={`Move ${labelFor.get(item) ?? item} earlier`}
                  >
                    <ArrowUp
                      aria-hidden="true"
                      className="size-3.5 -rotate-90"
                    />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onChange(value.filter((other) => other !== item))
                  }
                  className="grid size-7 place-items-center rounded-control hover:bg-surface"
                  aria-label={`Remove ${labelFor.get(item) ?? item}`}
                >
                  <Trash2 aria-hidden="true" className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <input
              {...props}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter, then pick below"
              className={cn(inputClass, "min-h-10")}
            />
          </div>
          <div className="max-h-36 overflow-y-auto rounded-control border border-line p-1.5">
            {available.length === 0 ? (
              <p className="px-1 py-1 text-caption text-ink-muted">
                Nothing else to add.
              </p>
            ) : (
              <ul className="flex flex-wrap gap-1.5">
                {available.map((option) => (
                  <li key={option.value}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange([...value, option.value]);
                        setQuery("");
                      }}
                      className="inline-flex min-h-8 items-center gap-1 rounded-control border border-line px-2 text-caption text-ink-muted hover:border-line-strong hover:text-ink"
                    >
                      <Plus aria-hidden="true" className="size-3" />
                      {option.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </Field>
  );
}

function move<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items];
  const [item] = next.splice(from, 1);
  if (item !== undefined) next.splice(to, 0, item);
  return next;
}

/** An ordered list of records (roles, screenshots, decisions…), each edited in its own panel. */
export function Repeater<T>({
  legend,
  items,
  onChange,
  blank,
  itemLabel,
  render,
  errors = [],
  max,
}: {
  legend: string;
  items: readonly T[];
  onChange: (items: T[]) => void;
  blank: () => T;
  itemLabel: (item: T, index: number) => string;
  render: (item: T, index: number) => ReactNode;
  errors?: string[];
  max?: number;
}) {
  return (
    <div className="space-y-3 md:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-small font-semibold">{legend}</h3>
        {(max === undefined || items.length < max) && (
          <button
            type="button"
            onClick={() => onChange([...items, blank()])}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-control border border-line-strong px-3 text-caption font-semibold hover:bg-raised"
          >
            <Plus aria-hidden="true" className="size-3.5" />
            Add
          </button>
        )}
      </div>
      {errors.length > 0 && items.length === 0 && (
        <p className="text-caption text-fault">{errors[0]}</p>
      )}
      {items.length === 0 ? (
        <p className="rounded-control border border-dashed border-line px-3 py-4 text-caption text-ink-muted">
          None yet.
        </p>
      ) : (
        <ol className="space-y-3">
          {items.map((item, index) => {
            const name = itemLabel(item, index) || `Item ${index + 1}`;
            return (
              <li
                key={index}
                className="rounded-control border border-line bg-canvas p-3 sm:p-4"
              >
                <div className="mb-3 flex flex-wrap items-center gap-1">
                  <p className="mr-auto min-w-0 truncate text-small font-semibold">
                    <span className="font-mono text-caption text-ink-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>{" "}
                    {name}
                  </p>
                  <IconButton
                    label={`Move ${name} up`}
                    disabled={index === 0}
                    onClick={() => onChange(move(items, index, index - 1))}
                  >
                    <ArrowUp aria-hidden="true" className="size-4" />
                  </IconButton>
                  <IconButton
                    label={`Move ${name} down`}
                    disabled={index === items.length - 1}
                    onClick={() => onChange(move(items, index, index + 1))}
                  >
                    <ArrowDown aria-hidden="true" className="size-4" />
                  </IconButton>
                  <IconButton
                    label={`Remove ${name}`}
                    onClick={() =>
                      onChange(items.filter((_, other) => other !== index))
                    }
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </IconButton>
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
                  {render(item, index)}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export function IconButton({
  label,
  onClick,
  disabled,
  children,
  type = "button",
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}

/**
 * A destructive button that asks first, in an in-page dialog (never `window.confirm`).
 * Focus moves into the dialog and returns to the button if cancelled.
 */
export function ConfirmButton({
  label,
  title,
  body,
  confirmLabel,
  onConfirm,
  redirectTo,
  compact,
}: {
  label: string;
  title: string;
  body: string;
  confirmLabel: string;
  onConfirm: () => Promise<ActionResult>;
  /** Where to go after it succeeds; otherwise the page refreshes in place. */
  redirectTo?: string;
  /** Icon-only trigger, for rows in a list. */
  compact?: boolean;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMessage(null);
          dialogRef.current?.showModal();
        }}
        aria-label={compact ? label : undefined}
        title={compact ? label : undefined}
        className={
          compact
            ? "grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-fault"
            : "inline-flex min-h-10 items-center gap-1.5 rounded-control border border-line-strong px-4 text-small font-semibold text-fault hover:bg-raised"
        }
      >
        <Trash2 aria-hidden="true" className="size-4" />
        {!compact && label}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-card border border-line bg-surface p-6 text-ink backdrop:bg-black/60"
      >
        <h2 id={titleId} className="text-h3 font-semibold">
          {title}
        </h2>
        <p className="mt-2 text-small text-ink-muted">{body}</p>
        {message && (
          <p role="alert" className="mt-3 text-small text-fault">
            {message}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            className="inline-flex min-h-10 items-center rounded-control border border-line-strong px-4 text-small font-semibold hover:bg-raised"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                const result = await onConfirm();
                if (!result.ok) return setMessage(result.message);
                dialogRef.current?.close();
                if (redirectTo) router.push(redirectTo);
                else {
                  router.refresh();
                  // The row (and its button) is gone; give focus a sensible home instead of <body>.
                  document.querySelector<HTMLElement>("main h1")?.focus();
                }
              })
            }
            className="inline-flex min-h-10 items-center rounded-control bg-fault px-4 text-small font-semibold text-canvas disabled:opacity-60"
          >
            {pending ? "Working…" : confirmLabel}
          </button>
        </div>
      </dialog>
    </>
  );
}
