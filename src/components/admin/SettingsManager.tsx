"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { WebsiteSettings } from "@/types/database";

export function SettingsManager({ settings }: { settings: WebsiteSettings }) {
  const router = useRouter();
  const [form, setForm] = useState<WebsiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const update = <K extends keyof WebsiteSettings>(key: K, value: WebsiteSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Failed to save settings.");
      } else {
        setMessage("Website settings saved persistently.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {message && (
        <div className="rounded-[4px] border border-[#005B5D] bg-[#F6F5F1] px-4 py-3 text-[14px] font-medium text-[#003F42]">
          {message}
        </div>
      )}

      {/* Company & Founder Info */}
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-6">
        <h2 className="border-b border-[#DFE3E1] pb-3 text-[16px] font-semibold">
          Company &amp; Founder Details
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="block text-[12.5px] font-semibold">Company Name</label>
            <input
              value={form.company_name}
              onChange={(e) => update("company_name", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Tagline</label>
            <input
              value={form.company_tagline}
              onChange={(e) => update("company_tagline", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Founder Name</label>
            <input
              value={form.founder_name}
              onChange={(e) => update("founder_name", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Founder Qualification</label>
            <input
              value={form.founder_qualification}
              onChange={(e) => update("founder_qualification", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Founder Profession</label>
            <input
              value={form.founder_profession}
              onChange={(e) => update("founder_profession", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Experience Label</label>
            <input
              value={form.experience_years_label}
              onChange={(e) => update("experience_years_label", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>
      </div>

      {/* Contact, Address & Social */}
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-6">
        <h2 className="border-b border-[#DFE3E1] pb-3 text-[16px] font-semibold">
          Contact Information &amp; Social Links
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="block text-[12.5px] font-semibold">Street Address</label>
            <input
              value={form.address_line}
              onChange={(e) => update("address_line", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">City</label>
            <input
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">State</label>
            <input
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Postal Code</label>
            <input
              value={form.postal_code}
              onChange={(e) => update("postal_code", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Official Email</label>
            <input
              type="email"
              value={form.email_official}
              onChange={(e) => update("email_official", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Primary Phone</label>
            <input
              value={form.phone_primary}
              onChange={(e) => update("phone_primary", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Secondary Phone</label>
            <input
              value={form.phone_secondary}
              onChange={(e) => update("phone_secondary", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Facebook URL</label>
            <input
              value={form.facebook_url}
              onChange={(e) => update("facebook_url", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Instagram URL</label>
            <input
              value={form.instagram_url}
              onChange={(e) => update("instagram_url", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">X / Twitter URL</label>
            <input
              value={form.twitter_url}
              onChange={(e) => update("twitter_url", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>
      </div>

      {/* Branding, Hero & Founder Photo */}
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-6">
        <h2 className="border-b border-[#DFE3E1] pb-3 text-[16px] font-semibold">
          Branding, Hero Content &amp; Media URLs
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[12.5px] font-semibold">Logo URL (Footer/Dark)</label>
            <input
              value={form.logo_url}
              onChange={(e) => update("logo_url", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Transparent Logo URL (Header)</label>
            <input
              value={form.logo_transparent_url}
              onChange={(e) => update("logo_transparent_url", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Favicon URL</label>
            <input
              value={form.favicon_url}
              onChange={(e) => update("favicon_url", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Hero Image URL</label>
            <input
              value={form.hero_image_url}
              onChange={(e) => update("hero_image_url", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Founder Photo URL (Client-Provided)</label>
            <input
              value={form.founder_photo_url || ""}
              onChange={(e) => update("founder_photo_url", e.target.value || null)}
              placeholder="/uploads/ajay-gaurh-portrait.jpg"
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-[13px] font-medium">
              <input
                type="checkbox"
                checked={form.founder_photo_approved}
                onChange={(e) => update("founder_photo_approved", e.target.checked)}
                className="h-4 w-4 accent-[#005B5D]"
              />
              <span>Founder Photo Client-Approved for Production</span>
            </label>
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Primary CTA Label</label>
            <input
              value={form.hero_primary_cta_label}
              onChange={(e) => update("hero_primary_cta_label", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Secondary CTA Label</label>
            <input
              value={form.hero_secondary_cta_label}
              onChange={(e) => update("hero_secondary_cta_label", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[12.5px] font-semibold">Hero Description</label>
            <textarea
              rows={2}
              value={form.hero_description}
              onChange={(e) => update("hero_description", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>
      </div>

      {/* Feature Visibility & Notifications */}
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white p-6">
        <h2 className="border-b border-[#DFE3E1] pb-3 text-[16px] font-semibold">
          Visibility, Notifications &amp; Default SEO
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2.5 text-[13.5px]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.show_products_on_home}
                onChange={(e) => update("show_products_on_home", e.target.checked)}
              />
              <span>Show Vastu Products on Homepage</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.show_courses_on_home}
                onChange={(e) => update("show_courses_on_home", e.target.checked)}
              />
              <span>Show Learning &amp; Courses on Homepage</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.show_case_studies}
                onChange={(e) => update("show_case_studies", e.target.checked)}
              />
              <span>Show Approved Case Studies on Homepage</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.show_testimonials}
                onChange={(e) => update("show_testimonials", e.target.checked)}
              />
              <span>Show Approved Testimonials on Homepage</span>
            </label>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[12.5px] font-semibold">Notification Email</label>
              <input
                type="email"
                value={form.notification_email}
                onChange={(e) => update("notification_email", e.target.value)}
                className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
              />
            </div>
            <label className="flex items-center gap-2 text-[13.5px]">
              <input
                type="checkbox"
                checked={form.email_notifications_enabled}
                onChange={(e) => update("email_notifications_enabled", e.target.checked)}
              />
              <span>Enable Automated Enquiry Email Notifications</span>
            </label>
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold">Default SEO Title</label>
            <input
              value={form.default_seo_title}
              onChange={(e) => update("default_seo_title", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold">Default SEO Description</label>
            <input
              value={form.default_seo_description}
              onChange={(e) => update("default_seo_description", e.target.value)}
              className="mt-1 w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-full bg-[#003F42] px-8 py-3 text-[14px] font-semibold text-white hover:bg-[#005B5D]"
      >
        {saving && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Save All Website Settings</span>
      </button>
    </form>
  );
}
