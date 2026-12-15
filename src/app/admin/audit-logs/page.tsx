import { AdminShell } from "@/components/admin/AdminShell";
import { getWebsiteSettings, listAuditLogs } from "@/lib/db/repository";
import { requireAdmin } from "@/lib/security/auth";

export const dynamic = "force-dynamic";

export default async function AdminAuditLogsPage() {
  const [admin, settings, logs] = await Promise.all([
    requireAdmin(["super_admin", "admin"]),
    getWebsiteSettings(),
    listAuditLogs(100),
  ]);

  return (
    <AdminShell admin={admin} settings={settings} pageTitle="Security & Audit Logs">
      <div className="overflow-x-auto rounded-[4px] border border-[#DFE3E1] bg-white">
        {logs.length === 0 ? (
          <p className="p-8 text-center text-[14px] text-[#555B5B]">
            No audit events recorded yet.
          </p>
        ) : (
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#DFE3E1] bg-[#F8F8F6] text-[11.5px] text-[#555B5B] uppercase">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Actor</th>
                <th className="px-4 py-3">Entity</th>
                <th className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE3E1]">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3 whitespace-nowrap text-[#555B5B]">
                    {new Date(log.created_at).toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#080808]">
                    {log.action}
                  </td>
                  <td className="px-4 py-3 text-[#555B5B]">
                    {log.actor_email || "System"}
                  </td>
                  <td className="px-4 py-3 text-[#555B5B]">{log.entity_type}</td>
                  <td className="max-w-xs truncate px-4 py-3 font-mono text-[11.5px] text-[#555B5B]">
                    {JSON.stringify(log.details)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
