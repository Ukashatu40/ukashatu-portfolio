import { ArrowDown, ArrowUp } from "lucide-react";

/** Up/down buttons for a row. Each is its own form posting to a server action, so they work without JavaScript. */
export function MoveButtons({
  name,
  isFirst,
  isLast,
  move,
}: {
  name: string;
  isFirst: boolean;
  isLast: boolean;
  move: (direction: "up" | "down") => () => Promise<void>;
}) {
  return (
    <>
      <form action={move("up")}>
        <button
          type="submit"
          disabled={isFirst}
          aria-label={`Move ${name} up`}
          title={`Move ${name} up`}
          className="grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowUp aria-hidden="true" className="size-4" />
        </button>
      </form>
      <form action={move("down")}>
        <button
          type="submit"
          disabled={isLast}
          aria-label={`Move ${name} down`}
          title={`Move ${name} down`}
          className="grid size-9 place-items-center rounded-control text-ink-muted hover:bg-raised hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowDown aria-hidden="true" className="size-4" />
        </button>
      </form>
    </>
  );
}

/** An on/off switch backed by a server action. `aria-pressed` tells screen readers the current state. */
export function ToggleButton({
  label,
  on,
  action,
}: {
  label: string;
  on: boolean;
  action: () => Promise<void>;
}) {
  return (
    <form action={action}>
      <button
        type="submit"
        aria-pressed={on}
        className={
          on
            ? "inline-flex min-h-8 items-center rounded-control border border-act/60 bg-act/10 px-2.5 text-caption font-semibold text-act"
            : "inline-flex min-h-8 items-center rounded-control border border-line px-2.5 text-caption text-ink-muted hover:border-line-strong hover:text-ink"
        }
      >
        {label}
      </button>
    </form>
  );
}
