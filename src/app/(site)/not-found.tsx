import type { Metadata } from "next";

import { NotFoundContent } from "@/components/layout/NotFoundContent";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** `notFound()` inside the public site: the site layout already provides the frame. */
export default function NotFound() {
  return <NotFoundContent />;
}
