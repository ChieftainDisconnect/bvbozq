// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { OperatorsView } from "@/components/admin/operators-view";
import { adminPageMetadata, requireAdmin } from "@/lib/admin/session";

export const generateMetadata = adminPageMetadata("Operators");

export default async function AdminOperatorsPage(): Promise<React.JSX.Element> {
  await requireAdmin();
  return <OperatorsView />;
}
