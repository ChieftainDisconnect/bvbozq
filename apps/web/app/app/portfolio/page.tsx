// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { PrivatePortfolio } from "@/components/private/portfolio";

export const metadata: Metadata = { title: "Portfolio" };

export default function Page() {
  return <PrivatePortfolio />;
}
