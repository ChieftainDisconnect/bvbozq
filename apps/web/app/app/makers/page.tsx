// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { PrivateMakers } from "@/components/private/makers";

export const metadata: Metadata = { title: "Makers" };

export default function Page() {
  return <PrivateMakers />;
}
