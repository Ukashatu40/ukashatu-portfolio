import { type NextRequest, NextResponse } from "next/server";

import { allowedGithubIds, isSignInConfigured } from "@/lib/auth/admin";
import { exchangeCode, fetchGithubUser, revokeToken } from "@/lib/auth/github";
import { STATE_COOKIE, STATE_PATH, statesMatch } from "@/lib/auth/oauth-state";
import {
  createSession,
  SESSION_TTL_SECONDS,
  sessionCookieName,
} from "@/lib/auth/session";
import { recordSignIn } from "@/lib/content/repository";

function toLogin(request: NextRequest, error: string) {
  const response = NextResponse.redirect(
    new URL(`/admin/login?error=${error}`, request.url),
  );
  response.cookies.delete({ name: STATE_COOKIE, path: STATE_PATH });
  return response;
}

/**
 * GitHub sends the browser back here. The state must match the cookie set when sign-in
 * started; the GitHub user ID must be on the allowlist. Only then is a session created.
 */
export async function GET(request: NextRequest) {
  if (!isSignInConfigured()) return toLogin(request, "config");

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  if (!code || !statesMatch(request.cookies.get(STATE_COOKIE)?.value, state)) {
    return toLogin(request, "state");
  }

  let user: { id: string; login: string };
  try {
    const redirectUri = new URL(
      "/admin/auth/callback",
      request.nextUrl.origin,
    ).toString();
    const accessToken = await exchangeCode(code, redirectUri);
    user = await fetchGithubUser(accessToken);
    await revokeToken(accessToken);
  } catch (error) {
    console.error("[admin] GitHub sign-in failed", error);
    return toLogin(request, "github");
  }

  if (!allowedGithubIds().has(user.id)) {
    await recordSignIn(
      { login: user.login },
      "denied",
      `Sign-in refused for GitHub user ${user.login} (${user.id})`,
    );
    return toLogin(request, "denied");
  }

  const secure = request.nextUrl.protocol === "https:";
  const session = await createSession(
    { githubId: user.id, githubLogin: user.login },
    request.headers.get("user-agent"),
  );
  await recordSignIn(
    { login: user.login },
    "signed-in",
    `Signed in as ${user.login}`,
  );

  const response = NextResponse.redirect(new URL("/admin", request.url));
  response.cookies.delete({ name: STATE_COOKIE, path: STATE_PATH });
  response.cookies.set(sessionCookieName(secure), session.token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  return response;
}
