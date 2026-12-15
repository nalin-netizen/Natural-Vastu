import { AdminShell } from "@/components/admin/AdminShell";
import { SeoManager } from "@/components/admin/SeoManager";
import { getWebsiteSettings, listSeoMetadata } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  const [admin, settings, items] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listSeoMetadata(),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="SEO Metadata">
      <SeoManager items={items} />
    </AdminShell>
  );
}
