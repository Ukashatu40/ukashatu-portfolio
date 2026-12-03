import "server-only";

/**
 * GitHub OAuth, the authorization-code flow, used only to learn who is signing in.
 * No scopes are requested (public profile only), and the access token is revoked as
 * soon as the user's ID has been read: nothing from GitHub is stored but the ID and login.
 */

const USER_AGENT = "portfolio-admin";

function credentials() {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  if (!clientId || !clientSecret)
    throw new Error("GitHub sign-in isn't configured.");
  return { clientId, clientSecret };
}

export function authorizeUrl(state: string, redirectUri: string): string {
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", credentials().clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("allow_signup", "false");
  return url.toString();
}

export async function exchangeCode(
  code: string,
  redirectUri: string,
): Promise<string> {
  const { clientId, clientSecret } = credentials();
  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": USER_AGENT,
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: redirectUri,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const body = (await response.json()) as {
    access_token?: string;
    error?: string;
  };
  if (!response.ok || !body.access_token)
    throw new Error(
      `GitHub token exchange failed: ${body.error ?? response.status}`,
    );
  return body.access_token;
}

export async function fetchGithubUser(
  accessToken: string,
): Promise<{ id: string; login: string }> {
  const response = await fetch("https://api.github.com/user", {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${accessToken}`,
      "User-Agent": USER_AGENT,
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok)
    throw new Error(`GitHub user lookup failed: ${response.status}`);
  const user = (await response.json()) as { id?: number; login?: string };
  if (typeof user.id !== "number" || typeof user.login !== "string")
    throw new Error("Unexpected GitHub user response.");
  return { id: String(user.id), login: user.login };
}

/** Best effort: the token is never used again, so revoking it just limits what a leak could do. */
export async function revokeToken(accessToken: string): Promise<void> {
  const { clientId, clientSecret } = credentials();
  try {
    await fetch(`https://api.github.com/applications/${clientId}/token`, {
      method: "DELETE",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({ access_token: accessToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });
  } catch {
    // Ignored: the sign-in itself already succeeded.
  }
}
