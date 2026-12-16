import Image from "next/image";

interface FounderVisualProps {
  founderName: string;
  qualification: string;
  profession: string;
  journeyStartYear: number;
  experienceYearsLabel: string;
  photoUrl: string | null;
  photoApproved: boolean;
  compact?: boolean;
}

const disciplines = [
  "Parashari Astrology",
  "Bhrigu Nandi Nadi",
  "Nakshatra Nadi",
  "Vedic & Advanced Vastu",
  "Energy & Aroma Vastu",
  "Industrial Vastu",
];

export function FounderVisual({
  founderName,
  qualification,
  profession,
  journeyStartYear,
  experienceYearsLabel,
  photoUrl,
  photoApproved,
  compact = false,
}: FounderVisualProps) {
  if (photoApproved && photoUrl) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9DEDA] bg-[#F7F6F2]">
        <Image
          src={photoUrl}
          alt={`${founderName} — ${profession}`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 38vw"
        />
      </div>
    );
  }

  return (
    <div
      className={
        compact
          ? "border-t border-b border-[#D9DEDA] py-6 sm:py-7"
          : "bg-[#F7F6F2] p-8 sm:p-10"
      }
    >
      <div className="flex items-end justify-between gap-4 border-b border-[#D9DEDA] pb-6">
        <div>
          <p className="nv-eyebrow">Principal Consultant</p>
          <p className="font-editorial mt-2 text-[42px] leading-none font-normal text-[#1D211F] sm:text-[48px]">
            {founderName}
          </p>
        </div>
        <div className="text-right">
          <p className="font-editorial text-[34px] leading-none text-[#125D60]">
            {journeyStartYear}
          </p>
          <p className="mt-1 text-[11.5px] tracking-wider text-[#626A65] uppercase">
            Practising Since
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-6 border-b border-[#D9DEDA] py-5 text-[14px]">
        <div>
          <dt className="text-[12px] text-[#626A65]">Academic Background</dt>
          <dd className="mt-1 font-medium text-[#1D211F]">{qualification}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#626A65]">Research &amp; Practice</dt>
          <dd className="mt-1 font-medium text-[#1D211F]">
            {experienceYearsLabel} years
          </dd>
        </div>
      </dl>

      <div className="pt-5">
        <p className="text-[11.5px] font-medium tracking-wider text-[#626A65] uppercase">
          Core Disciplines
        </p>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[#1D211F]">
          {disciplines.join("  ·  ")}
        </p>
      </div>
    </div>
  );
}
