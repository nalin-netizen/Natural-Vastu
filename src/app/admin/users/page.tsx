import { AdminShell } from "@/components/admin/AdminShell";
import { UsersManager } from "@/components/admin/UsersManager";
import { getWebsiteSettings, listAdminUsers } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const [admin, settings, users] = await Promise.all([
    requireAdmin(["super_admin", "admin"]),
    getWebsiteSettings(),
    listAdminUsers(),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Admin Users & Roles">
      <UsersManager users={users} currentAdminId={admin.id} />
    </AdminShell>
  );
}
