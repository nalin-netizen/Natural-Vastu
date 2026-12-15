import { AdminShell } from "@/components/admin/AdminShell";
import { ProductsManager } from "@/components/admin/ProductsManager";
import {
  getWebsiteSettings,
  listProductCategories,
  listProducts,
} from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [admin, settings, products, categories] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listProducts({ includeDrafts: true }),
    listProductCategories(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Vastu Products">
      <ProductsManager products={products} categories={categories} />
    </AdminShell>
  );
}
