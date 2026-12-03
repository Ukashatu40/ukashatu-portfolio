"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState } from "react";

import type { NavItem } from "@/types/content";

type Props = {
  items: readonly NavItem[];
  resumeUrl: string | null;
};

/**
 * Small-screen navigation in a native modal <dialog>: the browser provides the
 * focus trap, Escape to close and focus return to the Menu button.
 */
export function MobileMenu({ items, resumeUrl }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  const show = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="grid size-10 place-items-center rounded-control text-ink transition-colors duration-150 hover:bg-raised lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // A click on the backdrop lands on the <dialog> element itself.
          if (event.target === event.currentTarget) close();
        }}
        className="menu-sheet fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-sm border-l border-line bg-canvas p-0 text-ink lg:hidden"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <p id={titleId} className="font-semibold">
            Menu
          </p>
          <button
            type="button"
            onClick={close}
            className="grid size-10 place-items-center rounded-control transition-colors duration-150 hover:bg-raised"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Main" className="px-5 py-6">
          <ul className="divide-y divide-line">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-14 items-center font-semiwide text-h3 font-semibold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {resumeUrl && (
              <li>
                <a href={resumeUrl} className="flex min-h-14 items-center font-semiwide text-h3 font-semibold">
                  Résumé
                </a>
              </li>
            )}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
