"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type { FaqRecord, PublicationStatus } from "@/types/database";

export function FaqsManager({ faqs }: { faqs: FaqRecord[] }) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("General");
  const [sortOrder, setSortOrder] = useState(faqs.length + 1);
  const [featured, setFeatured] = useState(true);
  const [status, setStatus] = useState<PublicationStatus>("published");
  const [saving, setSaving] = useState(false);

  const loadForEdit = (f: FaqRecord) => {
    setEditingId(f.id);
    setQuestion(f.question);
    setAnswer(f.answer);
    setCategory(f.category);
    setSortOrder(f.sort_order);
    setFeatured(f.is_featured_home);
    setStatus(f.status);
  };

  const resetForm = () => {
    setEditingId(null);
    setQuestion("");
    setAnswer("");
    setCategory("General");
    setSortOrder(faqs.length + 1);
    setFeatured(true);
    setStatus("published");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          question,
          answer,
          category,
          sort_order: sortOrder,
          is_featured_home: featured,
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

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this FAQ?")) return;
    await fetch(`/api/admin/faqs?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">FAQs ({faqs.length})</h2>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#003F42] px-3.5 py-1.5 text-[12.5px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add FAQ</span>
          </button>
        </div>
        <ul className="divide-y divide-[#DFE3E1]">
          {faqs.map((f) => (
            <li key={f.id} className="flex items-start justify-between gap-3 px-5 py-4">
              <div>
                <p className="font-semibold text-[#080808]">{f.question}</p>
                <p className="mt-1 text-[13px] text-[#555B5B]">{f.answer}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => loadForEdit(f)}
                  className="rounded border border-[#DFE3E1] px-3 py-1 text-[12.5px] font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(f.id)}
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
        className="space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-5"
      >
        <h3 className="text-[16px] font-semibold">{editingId ? "Edit FAQ" : "Create FAQ"}</h3>
        <input
          required
          placeholder="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <textarea
          required
          rows={4}
          placeholder="Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <div className="grid grid-cols-3 gap-3">
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Category"
            className="rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            className="rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as PublicationStatus)}
            className="rounded border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <label className="flex items-center gap-2 text-[13px]">
          <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
          <span>Show on Homepage</span>
        </label>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{editingId ? "Update FAQ" : "Save FAQ"}</span>
        </button>
      </form>
    </div>
  );
}
