// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/card";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "List a private market";

export default function Image() {
  return renderOgCard({ eyebrow: "Create a market", title: "List a private market", subtitle: "Open a private perp market on any approved price feed." });
}
