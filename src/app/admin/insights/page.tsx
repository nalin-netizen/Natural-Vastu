import { AdminShell } from "@/components/admin/AdminShell";
import { InsightsManager } from "@/components/admin/InsightsManager";
import {
  getWebsiteSettings,
  listArticleCategories,
  listArticles,
} from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminInsightsPage() {
  const [admin, settings, articles, categories] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    listArticles({ includeDrafts: true }),
    listArticleCategories(true),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Insights & Articles">
      <InsightsManager articles={articles} categories={categories} />
    </AdminShell>
  );
}
