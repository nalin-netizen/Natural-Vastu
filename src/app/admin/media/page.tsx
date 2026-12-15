import { AdminShell } from "@/components/admin/AdminShell";
import { MediaManager } from "@/components/admin/MediaManager";
import { getWebsiteSettings, listMediaAssets } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const [admin, settings, assets] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listMediaAssets(),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Media Library">
      <MediaManager assets={assets} />
    </AdminShell>
  );
}
