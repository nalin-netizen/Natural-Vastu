"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import type { PublicationStatus, TestimonialRecord } from "@/types/database";

export function TestimonialsManager({ items }: { items: TestimonialRecord[] }) {
  const router = useRouter();
  const [clientName, setClientName] = useState("");
  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [quote, setQuote] = useState("");
  const [approved, setApproved] = useState(false);
  const [status, setStatus] = useState<PublicationStatus>("draft");
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_name: clientName,
          city: city || null,
          property_type: propertyType || null,
          quote,
          client_approved: approved,
          status,
        }),
      });
      if (res.ok) {
        setClientName("");
        setCity("");
        setPropertyType("");
        setQuote("");
        setApproved(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete testimonial?")) return;
    await fetch(`/api/admin/testimonials?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-5 lg:col-span-6">
        <h2 className="text-[15.5px] font-semibold">Testimonials ({items.length})</h2>
        <p className="mt-1 text-[12.5px] text-[#555B5B]">
          Only authentic testimonials with verified client permission are displayed.
        </p>
        {items.length === 0 ? (
          <p className="py-10 text-center text-[13.5px] text-[#555B5B]">
            No testimonials recorded yet. Homepage section stays automatically hidden.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[#DFE3E1]">
            {items.map((t) => (
              <li key={t.id} className="flex items-start justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold">{t.client_name}</p>
                  <p className="mt-1 text-[13px] text-[#555B5B]">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-1 text-[11.5px] text-[#005B5D]">
                    {t.status} · {t.client_approved ? "Client Approved" : "Pending Approval"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(t.id)}
                  className="rounded border border-red-200 p-1.5 text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-6"
      >
        <h3 className="text-[16px] font-semibold">Add Client-Approved Testimonial</h3>
        <input
          required
          placeholder="Approved Client Name"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            placeholder="City (optional)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
          <input
            placeholder="Property Type (optional)"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <textarea
          required
          rows={4}
          placeholder="Client Quote"
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <div className="flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-[13px]">
            <input type="checkbox" checked={approved} onChange={(e) => setApproved(e.target.checked)} />
            <span>Client Permission Verified</span>
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as PublicationStatus)}
            className="rounded border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>Save Testimonial</span>
        </button>
      </form>
    </div>
  );
}
