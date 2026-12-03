import { ArrowUpRight, LogOut } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { signOutAction } from "@/app/admin/actions";
import { TAccountMark } from "@/components/brand/TAccountMark";
import { AdminNav } from "@/components/admin/AdminNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { requireAdmin } from "@/lib/auth/admin";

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

/** Signed-in frame. The session check happens here and again in every page and action. */
async function Shell({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link
            href="/admin"
            className="-mx-2 flex min-h-10 items-center gap-2 rounded-control px-2 font-semibold"
          >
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
            <span className="hidden text-caption text-ink-muted sm:inline">
              Signed in as {admin.login}
            </span>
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

function ShellFallback() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto w-full max-w-7xl px-6 py-10 text-small text-ink-muted"
    >
      Checking your session…
    </div>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
