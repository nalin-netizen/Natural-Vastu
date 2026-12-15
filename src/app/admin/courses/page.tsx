import { AdminShell } from "@/components/admin/AdminShell";
import { CoursesManager } from "@/components/admin/CoursesManager";
import { getWebsiteSettings, listCourses } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const [admin, settings, courses] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listCourses(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Learning & Courses">
      <CoursesManager courses={courses} />
    </AdminShell>
  );
}
