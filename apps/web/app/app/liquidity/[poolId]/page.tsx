// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrivateLiquidity } from "@/components/private/liquidity";
import { SPOT_ENABLED } from "@/lib/private/markets";

export const metadata: Metadata = { title: "Liquidity" };

export default function Page() {
  if (!SPOT_ENABLED) notFound();
  return <PrivateLiquidity />;
}
