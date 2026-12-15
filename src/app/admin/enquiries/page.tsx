import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import {
  getWebsiteSettings,
  listCourseEnquiries,
  listProductEnquiries,
} from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const [admin, settings, productEnqs, courseEnqs] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listProductEnquiries(),
    listCourseEnquiries(),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Product & Course Enquiries">
      <EnquiriesManager
        productEnquiries={productEnqs}
        courseEnquiries={courseEnqs}
      />
    </AdminShell>
  );
}
