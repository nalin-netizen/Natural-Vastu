import { AdminShell } from "@/components/admin/AdminShell";
import { CaseStudiesManager } from "@/components/admin/CaseStudiesManager";
import { getWebsiteSettings, listCaseStudies } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminCaseStudiesPage() {
  const [admin, settings, items] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listCaseStudies(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Case Studies">
      <CaseStudiesManager items={items} />
    </AdminShell>
  );
}
