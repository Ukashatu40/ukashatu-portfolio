"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { markFilterNavigation } from "./filter-focus";

type Props = Omit<ComponentProps<typeof Link>, "scroll">;

/**
 * A catalogue filter link. It's a real link (works without JavaScript, can be shared and
 * bookmarked); with JavaScript it keeps the scroll position and hands focus to the results.
 */
export function FilterLink({ onClick, ...props }: Props) {
  return (
    <Link
      {...props}
      scroll={false}
      onClick={(event) => {
        markFilterNavigation();
        onClick?.(event);
      }}
    />
  );
}
