"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Loader2, Upload } from "lucide-react";
import type { MediaAssetRecord } from "@/types/database";

export function MediaManager({ assets }: { assets: MediaAssetRecord[] }) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [folder, setFolder] = useState("general");
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("alt_text", altText);
      fd.append("caption", caption);
      fd.append("folder", folder);

      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        setFile(null);
        setAltText("");
        setCaption("");
        router.refresh();
      }
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = async (id: string, url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleUpload}
        className="grid grid-cols-1 gap-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 md:grid-cols-12 md:items-end"
      >
        <div className="md:col-span-3">
          <label className="block text-[12.5px] font-semibold">Image File (max 5 MB)</label>
          <input
            type="file"
            required
            accept=".jpg,.jpeg,.png,.webp,.avif,.svg"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="mt-1.5 block w-full text-[13px]"
          />
        </div>
        <div className="md:col-span-3">
          <label className="block text-[12.5px] font-semibold">Alt Text</label>
          <input
            required
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Descriptive alt text"
            className="mt-1.5 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-[12.5px] font-semibold">Folder</label>
          <select
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            className="mt-1.5 w-full rounded border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
          >
            <option value="general">general</option>
            <option value="homepage">homepage</option>
            <option value="services">services</option>
            <option value="products">products</option>
            <option value="courses">courses</option>
            <option value="insights">insights</option>
            <option value="founder">founder</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-[12.5px] font-semibold">Caption</label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Optional"
            className="mt-1.5 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-4 py-2.5 text-[13.5px] font-semibold text-white"
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            <span>Upload</span>
          </button>
        </div>
        {error && (
          <p className="text-[13px] text-red-700 md:col-span-12">{error}</p>
        )}
      </form>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="flex flex-col justify-between rounded-[4px] border border-[#DFE3E1] bg-white p-4"
          >
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F6F5F1]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.url}
                  alt={asset.alt_text || asset.file_name}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 truncate text-[13.5px] font-semibold text-[#080808]">
                {asset.file_name}
              </p>
              <p className="truncate text-[12px] text-[#555B5B]">
                {asset.folder} · {asset.alt_text}
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyUrl(asset.id, asset.url)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded border border-[#DFE3E1] px-3 py-1.5 text-[12px] font-semibold hover:border-[#005B5D]"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copiedId === asset.id ? "Copied!" : "Copy URL"}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
