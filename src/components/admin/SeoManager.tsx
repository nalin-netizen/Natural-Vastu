"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { SeoMetadataRecord } from "@/types/database";

export function SeoManager({ items }: { items: SeoMetadataRecord[] }) {
  const router = useRouter();
  const [routePath, setRoutePath] = useState(items[0]?.route_path || "/");
  const [title, setTitle] = useState(items[0]?.title || "");
  const [description, setDescription] = useState(items[0]?.meta_description || "");
  const [schemaType, setSchemaType] = useState(items[0]?.schema_type || "WebPage");
  const [noindex, setNoindex] = useState(items[0]?.noindex || false);
  const [saving, setSaving] = useState(false);

  const loadRoute = (item: SeoMetadataRecord) => {
    setRoutePath(item.route_path);
    setTitle(item.title);
    setDescription(item.meta_description);
    setSchemaType(item.schema_type || "WebPage");
    setNoindex(item.noindex);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          route_path: routePath,
          title,
          meta_description: description,
          schema_type: schemaType || null,
          noindex,
        }),
      });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-6">
        <div className="border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">Route SEO Metadata</h2>
        </div>
        <ul className="divide-y divide-[#DFE3E1]">
          {items.map((item) => (
            <li
              key={item.id}
              onClick={() => loadRoute(item)}
              className={`cursor-pointer px-5 py-3.5 hover:bg-[#F8F8F6] ${
                routePath === item.route_path ? "bg-[#F6F5F1]" : ""
              }`}
            >
              <p className="font-mono text-[12.5px] font-semibold text-[#005B5D]">
                {item.route_path}
              </p>
              <p className="mt-1 truncate text-[13.5px] font-medium text-[#080808]">
                {item.title}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-6"
      >
        <h3 className="text-[16px] font-semibold">Edit SEO Metadata</h3>
        <div>
          <label className="block text-[12.5px] font-semibold">Route Path</label>
          <input
            required
            value={routePath}
            onChange={(e) => setRoutePath(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 font-mono text-[13px]"
          />
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold">Meta Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold">Meta Description</label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Schema Type</label>
            <input
              value={schemaType}
              onChange={(e) => setSchemaType(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-[13px]">
              <input type="checkbox" checked={noindex} onChange={(e) => setNoindex(e.target.checked)} />
              <span>noindex</span>
            </label>
          </div>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#003F42] px-6 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>Save SEO Record</span>
        </button>
      </form>
    </div>
  );
}
