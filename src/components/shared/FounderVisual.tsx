import Image from "next/image";
import type { WebsiteSettings } from "@/types/database";

interface FounderVisualProps {
  settings: WebsiteSettings;
}

/**
 * Section 19 strictly requires:
 * - Use a genuine client-approved portrait of Ajay Gaurh.
 * - Never generate or use a random stock portrait.
 * - If unavailable, render a clean typography-led panel without a portrait.
 */
export function FounderVisual({ settings }: FounderVisualProps) {
  const hasApprovedPhoto = Boolean(
    settings.founder_photo_approved && settings.founder_photo_url
  );

  if (hasApprovedPhoto && settings.founder_photo_url) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0]">
        <Image
          src={settings.founder_photo_url}
          alt={`${settings.founder_name} — ${settings.founder_profession}`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col justify-between rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] p-8 sm:p-10">
      <div>
        <p className="text-[13px] font-medium text-[#125D60]">
          Founder &amp; Principal Consultant
        </p>
        <p className="mt-3 text-[28px] font-medium tracking-tight text-[#202422]">
          {settings.founder_name}
        </p>
        <p className="mt-1 text-[15px] text-[#606762]">
          {settings.founder_qualification} · {settings.founder_profession}
        </p>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#DDE2DF] pt-6">
        <div>
          <dt className="text-[13px] text-[#606762]">Experience</dt>
          <dd className="mt-1 text-[22px] font-medium text-[#202422]">
            {settings.experience_years_label} Years
          </dd>
        </div>
        <div>
          <dt className="text-[13px] text-[#606762]">Practising Since</dt>
          <dd className="mt-1 text-[22px] font-medium text-[#202422]">
            {settings.journey_start_year}
          </dd>
        </div>
      </dl>
    </div>
  );
}
