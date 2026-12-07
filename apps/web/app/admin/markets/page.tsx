// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { MarketsView } from "@/components/admin/markets-view";
import { adminPageMetadata, requireAdmin } from "@/lib/admin/session";

export const generateMetadata = adminPageMetadata("Markets");

export default async function AdminMarketsPage(): Promise<React.JSX.Element> {
  await requireAdmin();
  return <MarketsView />;
}
