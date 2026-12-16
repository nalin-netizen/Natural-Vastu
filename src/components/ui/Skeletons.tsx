export function PageHeroSkeleton() {
  return (
    <div className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-12 lg:py-16">
      <div className="nv-container">
        <div className="mb-6 h-4 w-36 bg-[#D9DEDA]/70" />
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-3.5 w-28 bg-[#D9DEDA]/80" />
            <div className="h-12 w-4/5 bg-[#D9DEDA]/80" />
            <div className="h-5 w-full max-w-lg bg-[#D9DEDA]/60" />
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] w-full border border-[#D9DEDA] bg-[#EDEEE9]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="nv-container">
        <div className="grid grid-cols-1 border-t border-l border-[#D9DEDA] sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="border-r border-b border-[#D9DEDA] p-6">
              <div className="aspect-[4/3] w-full bg-[#EDEEE9]" />
              <div className="mt-5 h-5 w-2/3 bg-[#D9DEDA]/70" />
              <div className="mt-2 h-4 w-full bg-[#D9DEDA]/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
