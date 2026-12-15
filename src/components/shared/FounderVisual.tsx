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
          ? "border border-[#D9DEDA] bg-white p-7 sm:p-8"
          : "border border-[#D9DEDA] bg-[#F7F6F2] p-8 sm:p-10"
      }
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-[#D9DEDA] pb-5">
        <div>
          <p className="text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
            Founder
          </p>
          <p className="font-editorial mt-1 text-[30px] font-medium text-[#1D211F]">
            {founderName}
          </p>
        </div>
        <span className="text-[13px] font-medium text-[#125D60]">
          Since {journeyStartYear}
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 text-[14.5px] sm:grid-cols-2">
        <div>
          <dt className="text-[12px] text-[#626A65]">Qualification</dt>
          <dd className="mt-0.5 font-medium text-[#1D211F]">{qualification}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#626A65]">Experience</dt>
          <dd className="mt-0.5 font-medium text-[#1D211F]">
            {experienceYearsLabel} years
          </dd>
        </div>
      </dl>
    </div>
  );
}
