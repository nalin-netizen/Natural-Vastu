import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminIndexPage() {
  const admin = await getCurrentAdmin();
  if (admin) {
    redirect("/admin/dashboard");
  }
  redirect("/admin/login");
}
