"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, Loader2, Plus, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import type {
  ProductCategory,
  ProductRecord,
  PublicationStatus,
} from "@/types/database";

export function ProductsManager({
  products,
  categories,
}: {
  products: ProductRecord[];
  categories: ProductCategory[];
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string>(categories[0]?.id || "");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [usageGuidance, setUsageGuidance] = useState("");
  const [materialDetails, setMaterialDetails] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/service-products.jpg");
  const [optionalPrice, setOptionalPrice] = useState("");
  const [showPrice, setShowPrice] = useState(false);
  const [status, setStatus] = useState<PublicationStatus>("draft");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const loadForEdit = (p: ProductRecord) => {
    setEditingId(p.id);
    setCategoryId(p.category_id || "");
    setName(p.name);
    setSlug(p.slug);
    setShortDesc(p.short_description);
    setFullDesc(p.full_description);
    setUsageGuidance(p.usage_guidance || "");
    setMaterialDetails(p.material_details || "");
    setImageUrl(p.image_url);
    setOptionalPrice(p.optional_price !== null ? String(p.optional_price) : "");
    setShowPrice(p.show_price);
    setStatus(p.status);
    setMessage(null);
  };

  const resetForm = () => {
    setEditingId(null);
    setCategoryId(categories[0]?.id || "");
    setName("");
    setSlug("");
    setShortDesc("");
    setFullDesc("");
    setUsageGuidance("");
    setMaterialDetails("");
    setImageUrl("/images/service-products.jpg");
    setOptionalPrice("");
    setShowPrice(false);
    setStatus("draft");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          category_id: categoryId || null,
          slug: slug || slugify(name),
          name,
          short_description: shortDesc,
          full_description: fullDesc,
          usage_guidance: usageGuidance || null,
          material_details: materialDetails || null,
          image_url: imageUrl,
          optional_price: optionalPrice ? Number(optionalPrice) : null,
          show_price: showPrice,
          is_featured: true,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Failed to save product.");
      } else {
        setMessage("Product saved.");
        resetForm();
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete product "${title}"?`)) return;
    await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">Products ({products.length})</h2>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#003F42] px-3.5 py-1.5 text-[12.5px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Product</span>
          </button>
        </div>

        <ul className="divide-y divide-[#DFE3E1]">
          {products.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#080808]">{p.name}</span>
                  <span className="rounded-full bg-[#F6F5F1] px-2 py-0.5 text-[11px] font-semibold uppercase">
                    {p.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-[13px] text-[#555B5B]">
                  {p.category_name || "Uncategorized"} · {p.short_description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {p.status === "published" && (
                  <a
                    href={`/products/${p.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[#DFE3E1] p-1.5 text-[#555B5B] hover:text-[#005B5D]"
                    title="Preview product"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => loadForEdit(p)}
                  className="rounded border border-[#DFE3E1] px-3 py-1 text-[12.5px] font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id, p.name)}
                  className="rounded border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                  aria-label={`Delete ${p.name}`}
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
          {editingId ? "Edit Product" : "Add Vastu Product"}
        </h3>
        {message && (
          <p className="rounded bg-[#F6F5F1] px-3 py-2 text-[13px] font-medium text-[#005B5D]">
            {message}
          </p>
        )}

        <div>
          <label className="block text-[12.5px] font-semibold">Product Name</label>
          <input
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (!editingId) setSlug(slugify(e.target.value));
            }}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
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
            <label className="block text-[12.5px] font-semibold">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
            >
              <option value="">None</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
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
          <label className="block text-[12.5px] font-semibold">Full Description</label>
          <textarea
            required
            rows={3}
            value={fullDesc}
            onChange={(e) => setFullDesc(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>

        <div>
          <label className="block text-[12.5px] font-semibold">Usage Guidance</label>
          <input
            value={usageGuidance}
            onChange={(e) => setUsageGuidance(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Material Details</label>
            <input
              value={materialDetails}
              onChange={(e) => setMaterialDetails(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Image URL</label>
            <input
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Optional Price (INR)</label>
            <input
              type="number"
              value={optionalPrice}
              onChange={(e) => setOptionalPrice(e.target.value)}
              placeholder="Leave blank"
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

        <label className="flex items-center gap-2 text-[13px]">
          <input
            type="checkbox"
            checked={showPrice}
            onChange={(e) => setShowPrice(e.target.checked)}
            className="h-4 w-4 accent-[#005B5D]"
          />
          <span>Display optional price publicly</span>
        </label>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#005B5D]"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{editingId ? "Update Product" : "Save Product"}</span>
        </button>
      </form>
    </div>
  );
}
