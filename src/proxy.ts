import { type NextRequest, NextResponse } from "next/server";

/**
 * Admin routes only. A request without a session cookie is sent to the sign-in page before
 * anything renders. This is an optimistic check: the real one (`requireAdmin`, a database
 * lookup) runs in every admin page and action. Admin responses are also kept out of search
 * engines with a header, rather than a robots.txt line that would advertise the path.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicAdminPath =
    pathname === "/admin/login" || pathname.startsWith("/admin/auth/");
  const hasSession =
    request.cookies.has("__Host-admin_session") ||
    request.cookies.has("admin_session");

  const response =
    !isPublicAdminPath && !hasSession
      ? NextResponse.redirect(new URL("/admin/login", request.url))
      : NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
