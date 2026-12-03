import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { TAccountMark } from "@/components/brand/TAccountMark";
import { getAdmin, isSignInConfigured } from "@/lib/auth/admin";

export const metadata: Metadata = { title: "Sign in" };

const errors: Record<string, string> = {
  denied: "That GitHub account isn't allowed to manage this site.",
  state:
    "The sign-in link expired or was opened in another browser. Try again.",
  github: "GitHub didn't complete the sign-in. Try again.",
  config:
    "Sign-in isn't set up yet: GitHub credentials, allowed IDs or the database are missing.",
};

async function LoginContent({
  searchParams,
}: {
  searchParams: PageProps<"/admin/login">["searchParams"];
}) {
  if (await getAdmin()) redirect("/admin");
  const params = await searchParams;
  const error =
    typeof params.error === "string" ? errors[params.error] : undefined;
  const signedOut = params.signedOut === "1";
  const configured = isSignInConfigured();

  return (
    <>
      {error && (
        <p
          role="alert"
          className="mt-6 rounded-control border border-fault/50 px-3 py-2 text-small text-fault"
        >
          {error}
        </p>
      )}
      {signedOut && !error && (
        <p role="status" className="mt-6 text-small text-ok">
          You&apos;re signed out.
        </p>
      )}
      {configured ? (
        <a
          href="/admin/auth/github"
          className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-control bg-act px-5 text-small font-semibold text-on-act"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-4"
            fill="currentColor"
          >
            <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
          </svg>
          Sign in with GitHub
        </a>
      ) : (
        <p className="mt-8 text-small text-ink-muted">{errors.config}</p>
      )}
    </>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main id="main" className="grid flex-1 place-items-center px-4 py-16">
      <div className="w-full max-w-sm rounded-card border border-line bg-surface p-8">
        <TAccountMark className="size-7 text-act" />
        <h1 className="mt-6 text-h2 font-semibold">Sign in</h1>
        <p className="mt-2 text-small text-ink-muted">
          Only the site owner&apos;s GitHub account can sign in here.
        </p>
        <Suspense
          fallback={<p className="mt-8 text-small text-ink-muted">Loading…</p>}
        >
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
