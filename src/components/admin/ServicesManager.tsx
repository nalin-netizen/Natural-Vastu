"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, Loader2, Plus, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import type { PublicationStatus, ServiceRecord } from "@/types/database";

export function ServicesManager({ services }: { services: ServiceRecord[] }) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [numberLabel, setNumberLabel] = useState("06");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [overview, setOverview] = useState("");
  const [audience, setAudience] = useState("");
  const [scope, setScope] = useState("");
  const [approach, setApproach] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/service-vastu-visit.jpg");
  const [sortOrder, setSortOrder] = useState(6);
  const [status, setStatus] = useState<PublicationStatus>("draft");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const loadForEdit = (s: ServiceRecord) => {
    setEditingId(s.id);
    setNumberLabel(s.number_label);
    setTitle(s.title);
    setSlug(s.slug);
    setShortDesc(s.short_description);
    setOverview(s.overview);
    setAudience(s.intended_audience || "");
    setScope(s.consultation_scope || "");
    setApproach(s.approach_notes || "");
    setImageUrl(s.image_url);
    setSortOrder(s.sort_order);
    setStatus(s.status);
    setMessage(null);
  };

  const resetForm = () => {
    setEditingId(null);
    setNumberLabel("06");
    setTitle("");
    setSlug("");
    setShortDesc("");
    setOverview("");
    setAudience("");
    setScope("");
    setApproach("");
    setImageUrl("/images/service-vastu-visit.jpg");
    setSortOrder(services.length + 1);
    setStatus("draft");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          number_label: numberLabel,
          slug: slug || slugify(title),
          title,
          short_description: shortDesc,
          overview,
          intended_audience: audience || null,
          consultation_scope: scope || null,
          approach_notes: approach || null,
          image_url: imageUrl,
          sort_order: sortOrder,
          is_featured: true,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Failed to save service.");
      } else {
        setMessage("Service saved.");
        resetForm();
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete service "${name}"?`)) return;
    await fetch(`/api/admin/services?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">Services ({services.length})</h2>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#003F42] px-3.5 py-1.5 text-[12.5px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Service</span>
          </button>
        </div>

        <ul className="divide-y divide-[#DFE3E1]">
          {services.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-semibold text-[#005B5D]">{s.number_label}</span>
                  <span className="font-semibold text-[#080808]">{s.title}</span>
                  <span className="rounded-full bg-[#F6F5F1] px-2 py-0.5 text-[11px] font-semibold uppercase">
                    {s.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-[13px] text-[#555B5B]">{s.short_description}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {s.status === "published" && (
                  <a
                    href={`/services/${s.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[#DFE3E1] p-1.5 text-[#555B5B] hover:text-[#005B5D]"
                    title="Preview live page"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => loadForEdit(s)}
                  className="rounded border border-[#DFE3E1] px-3 py-1 text-[12.5px] font-semibold hover:border-[#005B5D]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(s.id, s.title)}
                  className="rounded border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                  aria-label={`Delete ${s.title}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-5"
      >
        <h3 className="text-[16px] font-semibold">
          {editingId ? "Edit Service" : "Create Service"}
        </h3>
        {message && (
          <p className="rounded bg-[#F6F5F1] px-3 py-2 text-[13px] font-medium text-[#005B5D]">
            {message}
          </p>
        )}

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Number</label>
            <input
              required
              value={numberLabel}
              onChange={(e) => setNumberLabel(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-[12.5px] font-semibold">Title</label>
            <input
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!editingId) setSlug(slugify(e.target.value));
              }}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Slug</label>
            <input
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as PublicationStatus)}
              className="mt-1 w-full rounded border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[12.5px] font-semibold">Short Description</label>
          <input
            required
            value={shortDesc}
            onChange={(e) => setShortDesc(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>

        <div>
          <label className="block text-[12.5px] font-semibold">Full Overview</label>
          <textarea
            required
            rows={3}
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>

        <div>
          <label className="block text-[12.5px] font-semibold">Intended Audience</label>
          <textarea
            rows={2}
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>

        <div>
          <label className="block text-[12.5px] font-semibold">Consultation Scope</label>
          <textarea
            rows={2}
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Image URL</label>
            <input
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Sort Order</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#005B5D]"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{editingId ? "Update Service" : "Create Service"}</span>
        </button>
      </form>
    </div>
  );
}
