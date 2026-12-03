"use server";

import { revalidatePath, updateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { currentSessionToken, requireAdmin } from "@/lib/auth/admin";
import { DEV_COOKIE, deleteSession, SECURE_COOKIE } from "@/lib/auth/session";
import { CONTENT_TAG } from "@/lib/content";
import {
  ContentError,
  createListItem,
  deleteListItem,
  deleteOrganisation,
  deleteProject,
  type ListEntity,
  listEntities,
  moveListItem,
  moveOrganisation,
  moveProject,
  recordSignIn,
  saveOrganisation,
  saveProfile,
  saveProject,
  setProjectFlag,
  updateListItem,
} from "@/lib/content/repository";
import { type FieldErrors, toFieldErrors } from "@/lib/content/schema";

/**
 * Admin mutations. Every action starts with `requireAdmin()` (a database session check;
 * Next.js also rejects cross-origin action calls), validates its input, writes through the
 * repository and expires the public content cache, so the next visit sees the change.
 */

export type ActionResult =
  | { ok: true; message: string; id?: string }
  | { ok: false; message: string; errors: FieldErrors };

const id = z.string().min(1).max(40);
const direction = z.enum(["up", "down"]);

function isListEntity(value: string): value is ListEntity {
  return Object.hasOwn(listEntities, value);
}

/**
 * Makes a change visible: expires the cached content snapshot, and every prerendered page,
 * including ones saved as "not found" (a draft that was just published), which carry no tag.
 */
function publish() {
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

/** Turns validation and repository errors into messages the form can show next to fields. */
async function run(
  work: () => Promise<string | void>,
  success: string,
): Promise<ActionResult> {
  try {
    const createdId = await work();
    publish();
    return { ok: true, message: success, id: createdId ?? undefined };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        ok: false,
        message: "Some fields need fixing.",
        errors: toFieldErrors(error),
      };
    }
    if (error instanceof ContentError) {
      return {
        ok: false,
        message: error.message,
        errors: error.field ? { [error.field]: error.message } : {},
      };
    }
    console.error("[admin] save failed", error);
    return {
      ok: false,
      message: "Saving failed. Nothing was changed.",
      errors: {},
    };
  }
}

// ---------------------------------------------------------------- forms (return results)

export async function saveProfileAction(
  values: unknown,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  return run(() => saveProfile(admin, values), "Profile saved.");
}

export async function saveListItemAction(
  entity: string,
  itemId: string | null,
  values: unknown,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!isListEntity(entity))
    return { ok: false, message: "Unknown list.", errors: {} };
  const label = listEntities[entity].label;
  return itemId
    ? run(
        () => updateListItem(admin, entity, id.parse(itemId), values),
        `Saved the ${label}.`,
      )
    : run(() => createListItem(admin, entity, values), `Added the ${label}.`);
}

export async function saveOrganisationAction(
  organisationId: string | null,
  values: unknown,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  return run(
    () =>
      saveOrganisation(
        admin,
        organisationId ? id.parse(organisationId) : null,
        values,
      ),
    "Experience saved.",
  );
}

export async function saveProjectAction(
  projectId: string | null,
  values: unknown,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  return run(
    () => saveProject(admin, projectId ? id.parse(projectId) : null, values),
    "Project saved.",
  );
}

export async function deleteProjectAction(
  projectId: string,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  return run(
    () => deleteProject(admin, id.parse(projectId)),
    "Project deleted.",
  );
}

export async function deleteOrganisationAction(
  organisationId: string,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  return run(
    () => deleteOrganisation(admin, id.parse(organisationId)),
    "Experience deleted.",
  );
}

export async function deleteListItemAction(
  entity: string,
  itemId: string,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!isListEntity(entity))
    return { ok: false, message: "Unknown list.", errors: {} };
  return run(
    () => deleteListItem(admin, entity, id.parse(itemId)),
    `Deleted the ${listEntities[entity].label}.`,
  );
}

// ---------------------------------------------------------------- list buttons (plain forms)

export async function moveListItemAction(
  entity: string,
  itemId: string,
  to: string,
) {
  const admin = await requireAdmin();
  if (!isListEntity(entity)) return;
  await moveListItem(admin, entity, id.parse(itemId), direction.parse(to));
  publish();
}

export async function moveOrganisationAction(
  organisationId: string,
  to: string,
) {
  const admin = await requireAdmin();
  await moveOrganisation(admin, id.parse(organisationId), direction.parse(to));
  publish();
}

export async function moveProjectAction(projectId: string, to: string) {
  const admin = await requireAdmin();
  await moveProject(admin, id.parse(projectId), direction.parse(to));
  publish();
}

export async function toggleProjectFlagAction(
  projectId: string,
  flag: string,
  value: boolean,
) {
  const admin = await requireAdmin();
  await setProjectFlag(
    admin,
    id.parse(projectId),
    z.enum(["published", "featured"]).parse(flag),
    value,
  );
  publish();
}

// ---------------------------------------------------------------- session

export async function signOutAction() {
  const admin = await requireAdmin();
  const token = await currentSessionToken();
  if (token) await deleteSession(token);
  const jar = await cookies();
  // A `__Host-` cookie can only be cleared with the same Secure, Path=/ attributes it was set with.
  jar.set(SECURE_COOKIE, "", {
    maxAge: 0,
    path: "/",
    secure: true,
    httpOnly: true,
    sameSite: "lax",
  });
  jar.set(DEV_COOKIE, "", {
    maxAge: 0,
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
  await recordSignIn(admin, "signed-out", `Signed out (${admin.login})`);
  redirect("/admin/login?signedOut=1");
}
