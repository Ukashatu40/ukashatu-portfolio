import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { isDatabaseConfigured } from "@/lib/db";

import { contentFromFiles } from "./files";
import { loadContentFromDatabase } from "./repository";
import type { SiteContent } from "./types";

/** The one cache tag for public content. Every admin write calls `updateTag(CONTENT_TAG)`. */
export const CONTENT_TAG = "content";

/**
 * Everything the public site renders, as one cached snapshot.
 *
 * Cached for as long as possible and invalidated only by admin writes, so public pages
 * are prerendered at build and stay static until something actually changes. Without a
 * database, or with an empty one, the content files are used instead.
 */
export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");

  if (!isDatabaseConfigured()) return contentFromFiles();
  return (await loadContentFromDatabase()) ?? contentFromFiles();
}

export type { Profile, SiteContent } from "./types";
