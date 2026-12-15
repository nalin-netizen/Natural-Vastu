import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { getDashboardMetrics, getWebsiteSettings } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [admin, settings, metrics] = await Promise.all([
    requireAdmin(),
    getWebsiteSettings(),
    getDashboardMetrics(),
  ]);

  const cards = [
    { label: "Total Enquiries", value: metrics.totalEnquiries, href: "/admin/consultations" },
    { label: "New Enquiries", value: metrics.newEnquiries, href: "/admin/consultations?status=New" },
    { label: "Scheduled Consultations", value: metrics.scheduledConsultations, href: "/admin/consultations?status=Scheduled" },
    { label: "Completed Consultations", value: metrics.completedConsultations, href: "/admin/consultations?status=Completed" },
    { label: "Product Enquiries", value: metrics.productEnquiries, href: "/admin/enquiries" },
    { label: "Course Enquiries", value: metrics.courseEnquiries, href: "/admin/enquiries" },
    { label: "Published Articles", value: metrics.publishedArticles, href: "/admin/insights" },
    { label: "Active Services", value: metrics.activeServices, href: "/admin/services" },
  ];

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Dashboard Overview">
      <div className="space-y-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="rounded-[4px] border border-[#DFE3E1] bg-white p-5 transition-colors hover:border-[#005B5D]"
            >
              <p className="text-[12.5px] font-medium text-[#555B5B]">{c.label}</p>
              <p className="mt-2 text-[28px] font-semibold text-[#080808]">
                {c.value}
              </p>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Recent Consultations */}
          <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#DFE3E1] pb-4">
              <h2 className="text-[16px] font-semibold text-[#080808]">
                Recent Consultation Enquiries
              </h2>
              <Link
                href="/admin/consultations"
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#005B5D] hover:underline"
              >
                <span>View All</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {metrics.recentConsultations.length === 0 ? (
              <p className="py-8 text-center text-[14px] text-[#555B5B]">
                No consultation enquiries recorded yet.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-[#F6F5F1] text-[12px] text-[#555B5B] uppercase">
                      <th className="py-2 pr-3">Ref</th>
                      <th className="py-2 pr-3">Client</th>
                      <th className="py-2 pr-3">Service</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F6F5F1]">
                    {metrics.recentConsultations.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 pr-3 font-mono text-[12px] text-[#005B5D]">
                          {c.reference_code}
                        </td>
                        <td className="py-3 pr-3">
                          <p className="font-medium text-[#080808]">{c.full_name}</p>
                          <p className="text-[12px] text-[#555B5B]">
                            {c.city} · {c.property_type}
                          </p>
                        </td>
                        <td className="py-3 pr-3 text-[#555B5B]">
                          {c.required_service}
                        </td>
                        <td className="py-3">
                          <span className="inline-block rounded-full bg-[#F6F5F1] px-2.5 py-0.5 text-[12px] font-semibold text-[#080808]">
                            {c.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#DFE3E1] pb-4">
              <h2 className="text-[16px] font-semibold text-[#080808]">
                Recent Admin Activity
              </h2>
              <Link
                href="/admin/audit-logs"
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#005B5D] hover:underline"
              >
                <span>Audit Logs</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {metrics.recentActivity.length === 0 ? (
              <p className="py-8 text-center text-[14px] text-[#555B5B]">
                No audit events logged yet.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#F6F5F1] text-[13px]">
                {metrics.recentActivity.map((a) => (
                  <li key={a.id} className="py-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#080808]">{a.action}</span>
                      <span className="text-[11.5px] text-[#555B5B]">
                        {new Date(a.created_at).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#555B5B]">
                      {a.actor_email || "System"} · {a.entity_type}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
