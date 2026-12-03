import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";

import { getSiteContent } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";
import { themeInitScript } from "@/lib/theme";

import "./globals.css";

// Archivo with its width axis: expanded for display type, normal for body (design doc §5.2).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Plex Mono only where content is literally code: identifiers, paths, headers.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

/** Site-wide defaults; pages override title and description. Reads the cached profile. */
export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getSiteContent();
  const title = `${profile.name}, ${profile.role.toLowerCase()}`;
  return {
    metadataBase: siteUrl,
    title: { default: title, template: `%s | ${profile.name}` },
    description: profile.description,
    authors: [{ name: profile.name }],
    alternates: { canonical: "/" },
    openGraph: { type: "website", siteName: profile.name, locale: "en_GB", title, description: profile.description },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  // Dark is the default theme regardless of the device setting.
  themeColor: "#10171d",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${archivo.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-canvas text-ink">{children}
      </body>
    </html>
  );
}
