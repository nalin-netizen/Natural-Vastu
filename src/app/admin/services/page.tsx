import { AdminShell } from "@/components/admin/AdminShell";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { getWebsiteSettings, listServices } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const [admin, settings, services] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listServices(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Services Management">
      <ServicesManager services={services} />
    </AdminShell>
  );
}
