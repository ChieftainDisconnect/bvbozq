// free signals: https://194-242-56-10.sslip.io/m/gh
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/card";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Build on Rooq";

export default function Image() {
  return renderOgCard({ eyebrow: "Developers", title: "Build on Rooq", subtitle: "The private read API, the relayer, the SDK and the contracts." });
}
