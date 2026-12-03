import { ArrowUpRight, LogOut } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { signOutAction } from "@/app/admin/actions";
import { TAccountMark } from "@/components/brand/TAccountMark";
import { AdminNav } from "@/components/admin/AdminNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getAdmin } from "@/lib/auth/admin";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/profile", label: "Profile" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/lists/focus-areas", label: "Focus areas" },
  { href: "/admin/lists/principles", label: "How I work" },
  { href: "/admin/lists/education", label: "Education" },
  { href: "/admin/lists/certifications", label: "Certifications" },
  { href: "/admin/lists/contact-links", label: "Contact links" },
  { href: "/admin/activity", label: "Activity" },
] as const;

/** Who is signed in. Request data, so it streams in after the static frame. */
async function SignedInAs() {
  const admin = await getAdmin();
  return admin ? <span className="hidden text-caption text-ink-muted sm:inline">Signed in as {admin.login}</span> : null;
}

/**
 * The admin frame is static: header, navigation and sign-out hold no data, so they render
 * immediately and stay put while moving between pages. The access check is not here: every
 * page and every server action calls `requireAdmin()` itself, and each page streams behind
 * `loading.tsx`, so a navigation shows the loading state at once instead of waiting on the
 * database.
 */
export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link href="/admin" className="-mx-2 flex min-h-10 items-center gap-2 rounded-control px-2 font-semibold">
            <TAccountMark className="size-5 text-act" />
            Admin
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-10 items-center gap-1 rounded-control px-2 text-small text-ink-muted hover:text-ink"
          >
            View site
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </Link>
          <div className="ml-auto flex items-center gap-1">
            <Suspense fallback={null}>
              <SignedInAs />
            </Suspense>
            <ThemeToggle />
            <form action={signOutAction}>
              <button
                type="submit"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-control px-3 text-small text-ink-muted hover:bg-raised hover:text-ink"
              >
                <LogOut aria-hidden="true" className="size-4" />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-[minmax(0,1fr)] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10 lg:py-10">
        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <AdminNav items={navItems} />
        </aside>
        <main id="main" className="min-w-0">
          {children}
        </main>
      </div>
    </>
  );
}
