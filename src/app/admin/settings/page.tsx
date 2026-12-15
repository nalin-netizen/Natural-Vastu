import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { getWebsiteSettings } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [admin, settings] = await Promise.all([
    requireAdmin(["super_admin", "admin"]),
    getWebsiteSettings(),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Website Settings">
      <SettingsManager settings={settings} />
    </AdminShell>
  );
}
