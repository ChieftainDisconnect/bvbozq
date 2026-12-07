// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { VolumeView } from "@/components/admin/volume-view";
import { adminPageMetadata, requireAdmin } from "@/lib/admin/session";

export const generateMetadata = adminPageMetadata("Volume");

export default async function AdminVolumePage(): Promise<React.JSX.Element> {
  await requireAdmin();
  return <VolumeView />;
}
