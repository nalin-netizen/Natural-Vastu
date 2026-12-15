import { AdminShell } from "@/components/admin/AdminShell";
import { FaqsManager } from "@/components/admin/FaqsManager";
import { getWebsiteSettings, listFaqs } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const [admin, settings, faqs] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listFaqs(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="FAQs Management">
      <FaqsManager faqs={faqs} />
    </AdminShell>
  );
}
