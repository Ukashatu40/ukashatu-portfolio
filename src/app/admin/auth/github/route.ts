import { type NextRequest, NextResponse } from "next/server";

import { isSignInConfigured } from "@/lib/auth/admin";
import { authorizeUrl } from "@/lib/auth/github";
import {
  newState,
  STATE_COOKIE,
  STATE_PATH,
  STATE_TTL_SECONDS,
} from "@/lib/auth/oauth-state";

/** Starts GitHub sign-in: remembers a random state in a short-lived cookie, then hands over to GitHub. */
export function GET(request: NextRequest) {
  if (!isSignInConfigured()) {
    return NextResponse.redirect(
      new URL("/admin/login?error=config", request.url),
    );
  }
  const state = newState();
  const redirectUri = new URL(
    "/admin/auth/callback",
    request.nextUrl.origin,
  ).toString();
  const response = NextResponse.redirect(authorizeUrl(state, redirectUri));
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: STATE_PATH,
    maxAge: STATE_TTL_SECONDS,
  });
  return response;
}
