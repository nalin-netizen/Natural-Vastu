import { AdminShell } from "@/components/admin/AdminShell";
import { CategoriesManager } from "@/components/admin/CategoriesManager";
import {
  getWebsiteSettings,
  listArticleCategories,
  listProductCategories,
} from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const [admin, settings, prodCats, artCats] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listProductCategories(true),
    listArticleCategories(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Categories">
      <CategoriesManager
        productCategories={prodCats}
        articleCategories={artCats}
      />
    </AdminShell>
  );
}
