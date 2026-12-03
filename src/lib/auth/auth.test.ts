import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { proxy } from "@/proxy";

import { allowedGithubIds, isSignInConfigured } from "./admin";
import { statesMatch } from "./oauth-state";
import { hashToken, sessionCookieName } from "./session";

afterEach(() => vi.unstubAllEnvs());

describe("session tokens", () => {
  it("are stored as a SHA-256 hash, never as the token", () => {
    const token = "a".repeat(43);
    expect(hashToken(token)).toMatch(/^[0-9a-f]{64}$/);
    expect(hashToken(token)).not.toContain(token);
    expect(hashToken(token)).toBe(hashToken(token));
    expect(hashToken(token)).not.toBe(hashToken("b".repeat(43)));
  });

  it("use the __Host- cookie over HTTPS only", () => {
    expect(sessionCookieName(true)).toBe("__Host-admin_session");
    expect(sessionCookieName(false)).toBe("admin_session");
  });
});

describe("OAuth state", () => {
  it("matches only the exact value", () => {
    expect(statesMatch("abc123", "abc123")).toBe(true);
    expect(statesMatch("abc123", "abc124")).toBe(false);
    expect(statesMatch("abc123", "abc1234")).toBe(false);
    expect(statesMatch(undefined, "abc123")).toBe(false);
    expect(statesMatch("abc123", null)).toBe(false);
  });
});

describe("admin allowlist", () => {
  it("accepts numeric GitHub IDs only", () => {
    vi.stubEnv("ADMIN_GITHUB_IDS", " 123 , octocat, 456,, 7e3 ");
    expect([...allowedGithubIds()]).toEqual(["123", "456"]);
  });

  it("is closed when unset", () => {
    vi.stubEnv("ADMIN_GITHUB_IDS", "");
    expect(allowedGithubIds().size).toBe(0);
  });

  it("needs GitHub credentials, an ID and a database before sign-in is offered", () => {
    vi.stubEnv("DATABASE_URL", "postgresql://localhost/db");
    vi.stubEnv("GITHUB_CLIENT_ID", "id");
    vi.stubEnv("GITHUB_CLIENT_SECRET", "secret");
    vi.stubEnv("ADMIN_GITHUB_IDS", "");
    expect(isSignInConfigured()).toBe(false);
    vi.stubEnv("ADMIN_GITHUB_IDS", "123");
    expect(isSignInConfigured()).toBe(true);
    vi.stubEnv("GITHUB_CLIENT_SECRET", "");
    expect(isSignInConfigured()).toBe(false);
  });
});

describe("proxy", () => {
  const request = (path: string, cookie?: string) =>
    new NextRequest(new URL(path, "https://example.com"), { headers: cookie ? { cookie } : {} });

  it("sends visitors without a session cookie to sign-in", () => {
    const response = proxy(request("/admin/projects"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://example.com/admin/login");
  });

  it("lets the sign-in page and OAuth routes through", () => {
    expect(proxy(request("/admin/login")).headers.get("location")).toBeNull();
    expect(proxy(request("/admin/auth/callback?code=x")).headers.get("location")).toBeNull();
  });

  it("passes requests with a cookie on to the real session check", () => {
    expect(proxy(request("/admin", "__Host-admin_session=x")).headers.get("location")).toBeNull();
  });

  it("keeps every admin response out of search engines and shared caches", () => {
    for (const response of [proxy(request("/admin")), proxy(request("/admin/login"))]) {
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      expect(response.headers.get("cache-control")).toBe("private, no-store");
    }
  });
});
