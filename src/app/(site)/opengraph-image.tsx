import { ImageResponse } from "next/og";

import { OgCard, ogColors, ogSize } from "@/components/og/OgCard";
import { getSiteContent } from "@/lib/content";

export const alt = "Portfolio of a full-stack software engineer";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const { profile: site } = await getSiteContent();
  const hero = site.hero;
  return new ImageResponse(
    <OgCard footer={`${site.role} · ${site.focus}`}>
      <div style={{ display: "flex", fontSize: 66, lineHeight: 1.08, letterSpacing: -1.2, maxWidth: 1056 }}>
        {hero.headline}
      </div>
      <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: ogColors.inkMuted, maxWidth: 900 }}>
        Ledgers, payment engines and event-driven backends, and the interfaces people use to run them.
      </div>
    </OgCard>,
    size,
  );
}
