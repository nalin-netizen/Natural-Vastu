"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import type { CourseRecord, PublicationStatus } from "@/types/database";

export function CoursesManager({ courses }: { courses: CourseRecord[] }) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [curriculum, setCurriculum] = useState("");
  const [mode, setMode] = useState("Online & In-Person Mentorship (On Enquiry)");
  const [duration, setDuration] = useState("Details shared on enquiry");
  const [schedule, setSchedule] = useState("");
  const [fee, setFee] = useState("");
  const [showSchedule, setShowSchedule] = useState(false);
  const [showFee, setShowFee] = useState(false);
  const [imageUrl, setImageUrl] = useState("/images/course-vastu-study.jpg");
  const [status, setStatus] = useState<PublicationStatus>("draft");
  const [saving, setSaving] = useState(false);

  const loadForEdit = (c: CourseRecord) => {
    setEditingId(c.id);
    setTitle(c.title);
    setSlug(c.slug);
    setShortDesc(c.short_description);
    setCurriculum(c.curriculum_overview);
    setMode(c.mode_of_learning || "");
    setDuration(c.duration || "");
    setSchedule(c.approved_schedule || "");
    setFee(c.approved_fee || "");
    setShowSchedule(c.show_schedule);
    setShowFee(c.show_fee);
    setImageUrl(c.image_url);
    setStatus(c.status);
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setShortDesc("");
    setCurriculum("");
    setMode("Online & In-Person Mentorship (On Enquiry)");
    setDuration("Details shared on enquiry");
    setSchedule("");
    setFee("");
    setShowSchedule(false);
    setShowFee(false);
    setImageUrl("/images/course-vastu-study.jpg");
    setStatus("draft");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          slug: slug || slugify(title),
          title,
          short_description: shortDesc,
          curriculum_overview: curriculum,
          mode_of_learning: mode || null,
          duration: duration || null,
          approved_schedule: schedule || null,
          approved_fee: fee || null,
          show_schedule: showSchedule,
          show_fee: showFee,
          image_url: imageUrl,
          is_featured: true,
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
    if (!window.confirm(`Delete course "${name}"?`)) return;
    await fetch(`/api/admin/courses?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingId === id) resetForm();
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">Courses ({courses.length})</h2>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#003F42] px-3.5 py-1.5 text-[12.5px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Course</span>
          </button>
        </div>

        <ul className="divide-y divide-[#DFE3E1]">
          {courses.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#080808]">{c.title}</span>
                  <span className="rounded-full bg-[#F6F5F1] px-2 py-0.5 text-[11px] font-semibold uppercase">
                    {c.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-[13px] text-[#555B5B]">
                  {c.short_description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadForEdit(c)}
                  className="rounded border border-[#DFE3E1] px-3 py-1 text-[12.5px] font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(c.id, c.title)}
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
        <h3 className="text-[16px] font-semibold">
          {editingId ? "Edit Course" : "Create Course"}
        </h3>
        <div>
          <label className="block text-[12.5px] font-semibold">Course Title</label>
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
          <label className="block text-[12.5px] font-semibold">Curriculum Overview</label>
          <textarea
            required
            rows={3}
            value={curriculum}
            onChange={(e) => setCurriculum(e.target.value)}
            className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Mode</label>
            <input
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Duration</label>
            <input
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Approved Schedule</label>
            <input
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
            <label className="mt-1.5 flex items-center gap-2 text-[12px]">
              <input type="checkbox" checked={showSchedule} onChange={(e) => setShowSchedule(e.target.checked)} />
              <span>Show schedule</span>
            </label>
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Approved Fee</label>
            <input
              value={fee}
              onChange={(e) => setFee(e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
            <label className="mt-1.5 flex items-center gap-2 text-[12px]">
              <input type="checkbox" checked={showFee} onChange={(e) => setShowFee(e.target.checked)} />
              <span>Show fee</span>
            </label>
          </div>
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
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{editingId ? "Update Course" : "Create Course"}</span>
        </button>
      </form>
    </div>
  );
}
