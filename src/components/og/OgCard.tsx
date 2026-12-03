import type { ReactNode } from "react";

/** Colours from the dark theme in globals.css; Satori can't read CSS variables. */
export const ogColors = {
  canvas: "#10171d",
  surface: "#172028",
  line: "#2a3946",
  lineStrong: "#5a6e7f",
  ink: "#e4eaee",
  inkMuted: "#93a1ac",
  act: "#f2b54e",
  data: "#7db8f0",
} as const;

export const ogSize = { width: 1200, height: 630 };

/** Shared frame for every social card: the T-account mark and name on top, a hairline footer. */
export function OgCard({ children, footer }: { children: ReactNode; footer: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: ogColors.canvas,
        color: ogColors.ink,
        padding: "64px 72px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="44" height="44" viewBox="0 0 24 24">
          <path d="M3 6.5 H21" stroke={ogColors.act} strokeWidth={2.5} strokeLinecap="round" />
          <path d="M12 6.5 V20" stroke={ogColors.act} strokeWidth={2.5} strokeLinecap="round" />
        </svg>
        <span style={{ fontSize: 30, color: ogColors.ink }}>Ukashatu Abdullahi</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>{children}</div>
      <div
        style={{
          display: "flex",
          borderTop: `1px solid ${ogColors.line}`,
          paddingTop: 24,
          fontSize: 24,
          color: ogColors.inkMuted,
        }}
      >
        {footer}
      </div>
    </div>
  );
}
