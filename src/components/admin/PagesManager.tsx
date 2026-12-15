"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { PageRecord, PublicationStatus } from "@/types/database";

export function PagesManager({ pages }: { pages: PageRecord[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<PageRecord | null>(pages[0] || null);
  const [title, setTitle] = useState(pages[0]?.title || "");
  const [subtitle, setSubtitle] = useState(pages[0]?.subtitle || "");
  const [status, setStatus] = useState<PublicationStatus>(pages[0]?.status || "published");
  const [saving, setSaving] = useState(false);

  const selectPage = (p: PageRecord) => {
    setSelected(p);
    setTitle(p.title);
    setSubtitle(p.subtitle || "");
    setStatus(p.status);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await fetch("/api/admin/pages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selected.id, title, subtitle: subtitle || null, status }),
      });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-5">
        <div className="border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">Core CMS Pages</h2>
        </div>
        <ul className="divide-y divide-[#DFE3E1]">
          {pages.map((p) => (
            <li
              key={p.id}
              onClick={() => selectPage(p)}
              className={`cursor-pointer px-5 py-4 hover:bg-[#F8F8F6] ${
                selected?.id === p.id ? "bg-[#F6F5F1]" : ""
              }`}
            >
              <p className="font-semibold text-[#080808]">{p.title}</p>
              <p className="text-[12.5px] text-[#555B5B]">
                /{p.slug} · {p.status}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-7"
      >
        <h3 className="text-[16px] font-semibold">
          Edit Page: {selected ? `/${selected.slug}` : "Select a page"}
        </h3>
        <div>
          <label className="block text-[12.5px] font-semibold">Page Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold">Subtitle</label>
          <input
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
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
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={saving || !selected}
          className="inline-flex items-center gap-2 rounded-full bg-[#003F42] px-6 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>Update Page</span>
        </button>
      </form>
    </div>
  );
}
