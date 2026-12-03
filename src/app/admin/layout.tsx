import type { Metadata } from "next";

/** The admin reads cookies and the database on every request; it is never prerendered or prefetched as static. */
export const instant = false;

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="flex min-h-dvh flex-col">{children}</div>;
}
