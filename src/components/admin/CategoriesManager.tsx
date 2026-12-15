"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import type { ArticleCategory, ProductCategory } from "@/types/database";

export function CategoriesManager({
  productCategories,
  articleCategories,
}: {
  productCategories: ProductCategory[];
  articleCategories: ArticleCategory[];
}) {
  const router = useRouter();
  const [kind, setKind] = useState<"product" | "article">("product");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name,
          slug: slug || slugify(name),
          description: description || null,
          status: "published",
        }),
      });
      if (res.ok) {
        setName("");
        setSlug("");
        setDescription("");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-5">
          <h2 className="text-[15.5px] font-semibold">
            Product Categories ({productCategories.length})
          </h2>
          <ul className="mt-4 divide-y divide-[#F6F5F1] text-[14px]">
            {productCategories.map((c) => (
              <li key={c.id} className="py-2.5">
                <p className="font-semibold text-[#080808]">{c.name}</p>
                <p className="text-[12.5px] text-[#555B5B]">/{c.slug}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-5">
          <h2 className="text-[15.5px] font-semibold">
            Article Categories ({articleCategories.length})
          </h2>
          <ul className="mt-4 divide-y divide-[#F6F5F1] text-[14px]">
            {articleCategories.map((c) => (
              <li key={c.id} className="py-2.5">
                <p className="font-semibold text-[#080808]">{c.name}</p>
                <p className="text-[12.5px] text-[#555B5B]">/{c.slug}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="h-fit space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-5"
      >
        <h3 className="text-[16px] font-semibold">Add Category</h3>
        <div>
          <label className="block text-[12.5px] font-semibold">Type</label>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as "product" | "article")}
            className="mt-1 w-full rounded border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
          >
            <option value="product">Product Category</option>
            <option value="article">Article Category</option>
          </select>
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold">Name</label>
          <input
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSlug(slugify(e.target.value));
            }}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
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
          <label className="block text-[12.5px] font-semibold">Description</label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>Save Category</span>
        </button>
      </form>
    </div>
  );
}
