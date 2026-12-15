import { AdminShell } from "@/components/admin/AdminShell";
import { PagesManager } from "@/components/admin/PagesManager";
import { getWebsiteSettings, listPages } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminPagesPage() {
  const [admin, settings, pages] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listPages(),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Pages & Content">
      <PagesManager pages={pages} />
    </AdminShell>
  );
}
