"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, FileText, Loader2, Search } from "lucide-react";
import type {
  ConsultationAttachment,
  ConsultationNote,
  ConsultationRecord,
  ConsultationStatus,
  ConsultationStatusHistory,
} from "@/types/database";

const STATUSES: ConsultationStatus[] = [
  "New",
  "Contacted",
  "Scheduled",
  "In Progress",
  "Completed",
  "Cancelled",
];

export function ConsultationsManager({
  initialRows,
}: {
  initialRows: ConsultationRecord[];
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detail, setDetail] = useState<{
    consultation: ConsultationRecord;
    attachments: ConsultationAttachment[];
    history: ConsultationStatusHistory[];
    notes: ConsultationNote[];
  } | null>(null);

  const [nextStatus, setNextStatus] = useState<ConsultationStatus>("New");
  const [scheduledFor, setScheduledFor] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [noteText, setNoteText] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = initialRows.filter((row) => {
    const matchStatus = statusFilter === "All" || row.status === statusFilter;
    const term = search.trim().toLowerCase();
    const matchSearch =
      !term ||
      row.full_name.toLowerCase().includes(term) ||
      row.reference_code.toLowerCase().includes(term) ||
      row.mobile_number.includes(term) ||
      row.city.toLowerCase().includes(term);
    return matchStatus && matchSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openDetail = async (id: string) => {
    setSelectedId(id);
    setDetailLoading(true);
    setFeedback(null);
    setNoteText("");
    try {
      const res = await fetch(`/api/admin/consultations/${id}`);
      const data = await res.json();
      if (res.ok && data.consultation) {
        setDetail(data);
        setNextStatus(data.consultation.status);
        setScheduledFor(
          data.consultation.scheduled_for
            ? data.consultation.scheduled_for.slice(0, 16)
            : ""
        );
        setFollowUpDate(data.consultation.follow_up_date || "");
      }
    } finally {
      setDetailLoading(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/consultations/${selectedId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: nextStatus,
          scheduled_for: scheduledFor || null,
          follow_up_date: followUpDate || null,
          note: noteText.trim() || undefined,
        }),
      });
      if (res.ok) {
        setFeedback("Consultation updated successfully.");
        setNoteText("");
        await openDetail(selectedId);
        router.refresh();
      } else {
        setFeedback("Failed to update consultation.");
      }
    } finally {
      setSaving(false);
    }
  };

  const exportUrl = `/api/admin/consultations/export?status=${encodeURIComponent(statusFilter)}&q=${encodeURIComponent(search)}`;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-[4px] border border-[#DFE3E1] bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#555B5B]" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, ref, phone, city..."
              className="w-64 rounded-[4px] border border-[#DFE3E1] py-2 pr-3 pl-9 text-[13.5px]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-[4px] border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <a
          href={exportUrl}
          className="inline-flex items-center gap-2 rounded-[4px] border border-[#080808] bg-white px-4 py-2 text-[13px] font-semibold text-[#080808] hover:bg-[#080808] hover:text-white"
        >
          <Download className="h-4 w-4" />
          <span>Export CSV</span>
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Table */}
        <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-7">
          {paged.length === 0 ? (
            <p className="p-10 text-center text-[14px] text-[#555B5B]">
              No matching consultation enquiries found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13.5px]">
                <thead className="border-b border-[#DFE3E1] bg-[#F8F8F6] text-[11.5px] text-[#555B5B] uppercase">
                  <tr>
                    <th className="px-4 py-3">Reference</th>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Service / Type</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE3E1]">
                  {paged.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => openDetail(row.id)}
                      className={`cursor-pointer transition-colors hover:bg-[#F8F8F6] ${
                        selectedId === row.id ? "bg-[#F6F5F1]" : ""
                      }`}
                    >
                      <td className="px-4 py-3 font-mono text-[12px] font-semibold text-[#005B5D]">
                        {row.reference_code}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#080808]">{row.full_name}</p>
                        <p className="text-[12px] text-[#555B5B]">
                          {row.mobile_number} · {row.city}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[#080808]">{row.required_service}</p>
                        <p className="text-[12px] text-[#555B5B]">{row.property_type}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block rounded-full border border-[#DFE3E1] bg-white px-2.5 py-0.5 text-[12px] font-semibold">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-[#DFE3E1] px-4 py-3 text-[13px]">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded border border-[#DFE3E1] px-3 py-1 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded border border-[#DFE3E1] px-3 py-1 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Detail Panel */}
        <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-5">
          {!selectedId && (
            <p className="py-12 text-center text-[14px] text-[#555B5B]">
              Select any consultation row to review requirements, attachments, status
              history, and internal notes.
            </p>
          )}

          {selectedId && detailLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-5 w-5 animate-spin text-[#005B5D]" />
            </div>
          )}

          {selectedId && !detailLoading && detail && (
            <div className="space-y-6">
              <div className="border-b border-[#DFE3E1] pb-4">
                <p className="font-mono text-[12.5px] font-semibold text-[#005B5D]">
                  {detail.consultation.reference_code}
                </p>
                <h2 className="mt-1 text-[19px] font-semibold text-[#080808]">
                  {detail.consultation.full_name}
                </h2>
                <p className="text-[13.5px] text-[#555B5B]">
                  {detail.consultation.mobile_number}
                  {detail.consultation.email ? ` · ${detail.consultation.email}` : ""} ·{" "}
                  {detail.consultation.city}
                </p>
              </div>

              <div className="space-y-2 text-[13.5px]">
                <p>
                  <strong>Property:</strong> {detail.consultation.property_type}
                </p>
                <p>
                  <strong>Service:</strong> {detail.consultation.required_service}
                </p>
                {detail.consultation.preferred_date && (
                  <p>
                    <strong>Preferred Date:</strong> {detail.consultation.preferred_date}
                  </p>
                )}
                {detail.consultation.preferred_mode && (
                  <p>
                    <strong>Preferred Mode:</strong> {detail.consultation.preferred_mode}
                  </p>
                )}
                <div className="rounded bg-[#F8F8F6] p-3 text-[#080808]">
                  {detail.consultation.description}
                </div>
              </div>

              {detail.attachments.length > 0 && (
                <div>
                  <h3 className="text-[12.5px] font-semibold text-[#555B5B] uppercase">
                    Private Attachments
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {detail.attachments.map((att) => (
                      <li key={att.id}>
                        <a
                          href={`/api/admin/attachments/${att.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#005B5D] hover:underline"
                        >
                          <FileText className="h-4 w-4" />
                          <span>
                            {att.file_name} ({att.attachment_kind.replace("_", " ")})
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleUpdate} className="space-y-4 border-t border-[#DFE3E1] pt-4">
                {feedback && (
                  <p className="rounded bg-[#F6F5F1] px-3 py-2 text-[13px] font-medium text-[#005B5D]">
                    {feedback}
                  </p>
                )}

                <div>
                  <label className="block text-[12.5px] font-semibold text-[#080808]">
                    Status
                  </label>
                  <select
                    value={nextStatus}
                    onChange={(e) => setNextStatus(e.target.value as ConsultationStatus)}
                    className="mt-1 w-full rounded-[4px] border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#080808]">
                      Scheduled Date &amp; Time
                    </label>
                    <input
                      type="datetime-local"
                      value={scheduledFor}
                      onChange={(e) => setScheduledFor(e.target.value)}
                      className="mt-1 w-full rounded-[4px] border border-[#DFE3E1] px-2.5 py-2 text-[12.5px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#080808]">
                      Follow-up Date
                    </label>
                    <input
                      type="date"
                      value={followUpDate}
                      onChange={(e) => setFollowUpDate(e.target.value)}
                      className="mt-1 w-full rounded-[4px] border border-[#DFE3E1] px-2.5 py-2 text-[12.5px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-semibold text-[#080808]">
                    Add Internal Note
                  </label>
                  <textarea
                    rows={2}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Record call summary or follow-up details..."
                    className="mt-1 w-full rounded-[4px] border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#005B5D]"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Save Update</span>
                </button>
              </form>

              {detail.notes.length > 0 && (
                <div className="border-t border-[#DFE3E1] pt-4">
                  <h3 className="text-[12px] font-semibold text-[#555B5B] uppercase">
                    Internal Notes
                  </h3>
                  <ul className="mt-2 space-y-2 text-[13px]">
                    {detail.notes.map((n) => (
                      <li key={n.id} className="rounded bg-[#F8F8F6] p-2.5">
                        <p className="text-[#080808]">{n.note}</p>
                        <p className="mt-1 text-[11px] text-[#555B5B]">
                          {n.author_name} · {new Date(n.created_at).toLocaleString("en-IN")}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {detail.history.length > 0 && (
                <div className="border-t border-[#DFE3E1] pt-4">
                  <h3 className="text-[12px] font-semibold text-[#555B5B] uppercase">
                    Status History
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[12.5px] text-[#555B5B]">
                    {detail.history.map((h) => (
                      <li key={h.id}>
                        <strong className="text-[#080808]">{h.new_status}</strong> —{" "}
                        {new Date(h.created_at).toLocaleString("en-IN")}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
