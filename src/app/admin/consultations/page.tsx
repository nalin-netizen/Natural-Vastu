import { AdminShell } from "@/components/admin/AdminShell";
import { ConsultationsManager } from "@/components/admin/ConsultationsManager";
import { getWebsiteSettings, listConsultations } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminConsultationsPage() {
  const [admin, settings, rows] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listConsultations(),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Consultations & Scheduling">
      <ConsultationsManager initialRows={rows} />
    </AdminShell>
  );
}
