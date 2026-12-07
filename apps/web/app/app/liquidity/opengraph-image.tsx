// free signals: https://194-242-56-10.sslip.io/m/gh
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/card";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Earn pool fees privately";

export default function Image() {
  return renderOgCard({ eyebrow: "Liquidity", title: "Earn pool fees privately", subtitle: "Add to a spot pool without publishing your share." });
}
