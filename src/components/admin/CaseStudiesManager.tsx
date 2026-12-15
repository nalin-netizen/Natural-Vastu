"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import type { CaseStudyRecord, PublicationStatus } from "@/types/database";

export function CaseStudiesManager({ items }: { items: CaseStudyRecord[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [segment, setSegment] = useState("Residential Vastu");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [challenge, setChallenge] = useState("");
  const [approach, setApproach] = useState("");
  const [remedies, setRemedies] = useState("");
  const [approved, setApproved] = useState(false);
  const [status, setStatus] = useState<PublicationStatus>("draft");
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/case-studies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: slug || slugify(title),
          title,
          property_segment: segment,
          location: location || null,
          summary,
          challenge,
          consultation_approach: approach,
          remedies_applied: remedies,
          client_approved: approved,
          status,
        }),
      });
      if (res.ok) {
        setTitle("");
        setSlug("");
        setSummary("");
        setChallenge("");
        setApproach("");
        setRemedies("");
        setApproved(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this case study?")) return;
    await fetch(`/api/admin/case-studies?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-5 lg:col-span-6">
        <h2 className="text-[15.5px] font-semibold">Case Studies ({items.length})</h2>
        <p className="mt-1 text-[12.5px] text-[#555B5B]">
          Only case studies marked both &ldquo;Published&rdquo; and &ldquo;Client Approved&rdquo;
          appear publicly.
        </p>
        {items.length === 0 ? (
          <p className="py-10 text-center text-[13.5px] text-[#555B5B]">
            No case studies created yet. Public section stays automatically hidden.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[#DFE3E1]">
            {items.map((c) => (
              <li key={c.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-[12px] text-[#555B5B]">
                    {c.property_segment} · {c.status} ·{" "}
                    {c.client_approved ? "Client Approved" : "Awaiting Approval"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(c.id)}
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
        <h3 className="text-[16px] font-semibold">Add Client-Approved Case Study</h3>
        <input
          required
          placeholder="Title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setSlug(slugify(e.target.value));
          }}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            required
            placeholder="Slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
          <input
            required
            placeholder="Property Segment"
            value={segment}
            onChange={(e) => setSegment(e.target.value)}
            className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <input
          placeholder="Location (optional)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <textarea
          required
          rows={2}
          placeholder="Brief Summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <textarea
          required
          rows={2}
          placeholder="Property Context & Observations"
          value={challenge}
          onChange={(e) => setChallenge(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <textarea
          required
          rows={2}
          placeholder="Consultation Approach"
          value={approach}
          onChange={(e) => setApproach(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <textarea
          required
          rows={2}
          placeholder="Non-Demolition / Practical Remedies Applied"
          value={remedies}
          onChange={(e) => setRemedies(e.target.value)}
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
          <span>Save Case Study</span>
        </button>
      </form>
    </div>
  );
}
