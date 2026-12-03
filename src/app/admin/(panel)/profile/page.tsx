import type { Metadata } from "next";

import { ProfileForm } from "@/components/admin/ProfileForm";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/admin";
import { adminProfile } from "@/lib/content/repository";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  await requireAdmin();
  const profile = await adminProfile();

  const values = {
    name: profile?.name ?? "",
    role: profile?.role ?? "",
    focus: profile?.focus ?? "",
    description: profile?.description ?? "",
    location: profile?.location ?? "",
    availability: profile?.availability ?? "",
    resumeUrl: profile?.resumeUrl ?? "",
    heroHeadline: profile?.heroHeadline ?? "",
    heroIntro: profile?.heroIntro ?? "",
    aboutParagraphs: profile?.aboutParagraphs ?? [],
    portrait:
      profile?.portraitSrc && profile.portraitWidth && profile.portraitHeight
        ? {
            src: profile.portraitSrc,
            alt: profile.portraitAlt ?? "",
            width: profile.portraitWidth,
            height: profile.portraitHeight,
          }
        : null,
  };

  return (
    <>
      <AdminPageHeader
        title="Profile"
        description="Your name, the hero, the About section and the site description."
      />
      <ProfileForm initial={values} />
    </>
  );
}
