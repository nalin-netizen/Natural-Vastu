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

/**
 * Editorial founder plate.
 * Renders a genuine 4:5 portrait when approved photography is supplied;
 * otherwise renders an unboxed architectural typographic ledger (never an AI portrait).
 */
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
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
        <Image
          src={photoUrl}
          alt={`${founderName}, ${profession}`}
          fill
          className="object-cover object-[50%_15%]"
          sizes="(max-width: 1024px) 100vw, 38vw"
        />
      </div>
    );
  }

  return (
    <div
      className={
        compact
          ? "border-t border-b border-[#D9DEDA] py-7"
          : "border-t border-b border-[#D9DEDA] bg-[#EAE8E2]/45 p-7 sm:p-9"
      }
    >
      <div className="flex items-end justify-between gap-4 border-b border-[#D9DEDA] pb-5">
        <div>
          <p className="nv-eyebrow">Principal Consultant</p>
          <p className="mt-2 text-[28px] leading-tight font-semibold text-[#202422] sm:text-[32px]">
            {founderName}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[24px] leading-none font-semibold text-[#125D60] tabular-nums">
            {journeyStartYear}
          </p>
          <p className="mt-1 text-[11.5px] tracking-wider text-[#626A65] uppercase">
            Practising Since
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-6 border-b border-[#D9DEDA] py-5 text-[14px]">
        <div>
          <dt className="text-[12px] text-[#626A65]">Qualification</dt>
          <dd className="mt-1 font-medium text-[#202422]">{qualification}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#626A65]">Experience</dt>
          <dd className="mt-1 font-medium text-[#202422]">
            {experienceYearsLabel} years
          </dd>
        </div>
      </dl>

      <div className="pt-5">
        <p className="text-[11.5px] font-medium tracking-wider text-[#626A65] uppercase">
          Core Disciplines
        </p>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[#202422]">
          {disciplines.join("  ·  ")}
        </p>
      </div>
    </div>
  );
}
