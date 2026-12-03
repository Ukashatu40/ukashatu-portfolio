"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

import { applyTheme, readTheme, subscribeToTheme, type Theme } from "@/lib/theme";

const serverTheme = (): Theme => "dark";

/**
 * Switches between the dark (default) and light themes. The theme lives on
 * <html data-theme>, set before first paint by the inline script in the root layout,
 * so this button only reads and updates that attribute.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, serverTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => applyTheme(next)}
      aria-label={`Switch to ${next} theme`}
      className="grid size-10 place-items-center rounded-control text-ink-muted transition-colors duration-150 hover:bg-raised hover:text-ink"
    >
      {theme === "dark" ? (
        <Sun aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.5} />
      ) : (
        <Moon aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.5} />
      )}
    </button>
  );
}
