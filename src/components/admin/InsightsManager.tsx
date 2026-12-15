"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, Loader2, Plus, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import type {
  ArticleCategory,
  ArticleRecord,
  PublicationStatus,
} from "@/types/database";

export function InsightsManager({
  articles,
  categories,
}: {
  articles: ArticleRecord[];
  categories: ArticleCategory[];
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [coverUrl, setCoverUrl] = useState("/images/insight-residential.jpg");
  const [authorName, setAuthorName] = useState("Ajay Gaurh");
  const [readingTime, setReadingTime] = useState(4);
  const [status, setStatus] = useState<PublicationStatus>("draft");
  const [saving, setSaving] = useState(false);

  const loadForEdit = (a: ArticleRecord) => {
    setEditingId(a.id);
    setCategoryId(a.category_id || "");
    setTitle(a.title);
    setSlug(a.slug);
    setExcerpt(a.excerpt);
    setContent(a.content);
    setCoverUrl(a.cover_image_url);
    setAuthorName(a.author_name);
    setReadingTime(a.reading_time_minutes);
    setStatus(a.status);
  };

  const resetForm = () => {
    setEditingId(null);
    setCategoryId(categories[0]?.id || "");
    setTitle("");
    setSlug("");
    setExcerpt("");
    setContent("");
    setCoverUrl("/images/insight-residential.jpg");
    setAuthorName("Ajay Gaurh");
    setReadingTime(4);
    setStatus("draft");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          category_id: categoryId || null,
          slug: slug || slugify(title),
          title,
          excerpt,
          content,
          cover_image_url: coverUrl,
          author_name: authorName,
          reading_time_minutes: readingTime,
          status,
        }),
      });
      if (res.ok) {
        resetForm();
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete article "${name}"?`)) return;
    await fetch(`/api/admin/insights?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-6">
        <div className="flex items-center justify-between border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">Articles ({articles.length})</h2>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#003F42] px-3.5 py-1.5 text-[12.5px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Article</span>
          </button>
        </div>
        <ul className="divide-y divide-[#DFE3E1]">
          {articles.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-3 px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate font-semibold text-[#080808]">{a.title}</span>
                  <span className="rounded-full bg-[#F6F5F1] px-2 py-0.5 text-[11px] font-semibold uppercase">
                    {a.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-[12.5px] text-[#555B5B]">
                  {a.category_name || "Uncategorized"} · {a.reading_time_minutes} min
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {a.status === "published" && (
                  <a
                    href={`/insights/${a.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[#DFE3E1] p-1.5 text-[#555B5B]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => loadForEdit(a)}
                  className="rounded border border-[#DFE3E1] px-3 py-1 text-[12.5px] font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(a.id, a.title)}
                  className="rounded border border-red-200 p-1.5 text-red-700"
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
        className="space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-6"
      >
        <h3 className="text-[16px] font-semibold">
          {editingId ? "Edit Article" : "Write New Article"}
        </h3>
        <div>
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
        <div className="grid grid-cols-3 gap-3">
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
          <label className="block text-[12.5px] font-semibold">Excerpt</label>
          <textarea
            required
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div>
          <label className="block text-[12.5px] font-semibold">Article Body</label>
          <textarea
            required
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label className="block text-[12.5px] font-semibold">Cover Image URL</label>
            <input
              required
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Minutes</label>
            <input
              type="number"
              min={1}
              value={readingTime}
              onChange={(e) => setReadingTime(Number(e.target.value))}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{editingId ? "Update Article" : "Save Article"}</span>
        </button>
      </form>
    </div>
  );
}
