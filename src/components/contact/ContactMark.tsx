import { Mail, Phone } from "lucide-react";
import { siGithub } from "simple-icons";

import { MarkTile } from "@/components/ui/MarkTile";
import type { ContactKind } from "@/types/content";

/**
 * The mark for each contact channel, in the shared tile.
 * LinkedIn's logo isn't in Simple Icons, so it uses the same monogram fallback as other marks.
 */
export function ContactMark({ kind, size = "md" }: { kind: ContactKind; size?: "sm" | "md" }) {
  switch (kind) {
    case "github":
      return <MarkTile icon={siGithub} size={size} />;
    case "linkedin":
      return <MarkTile monogram="in" size={size} />;
    case "email":
      return <MarkTile glyph={<Mail className="size-4" strokeWidth={1.5} />} size={size} />;
    case "phone":
      return <MarkTile glyph={<Phone className="size-4" strokeWidth={1.5} />} size={size} />;
  }
}
