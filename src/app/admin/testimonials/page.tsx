import { AdminShell } from "@/components/admin/AdminShell";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";
import { getWebsiteSettings, listTestimonials } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const [admin, settings, items] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listTestimonials(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Testimonials">
      <TestimonialsManager items={items} />
    </AdminShell>
  );
}
