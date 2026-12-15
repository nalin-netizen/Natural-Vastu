export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-[#F8F8F6] p-6 lg:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-8 w-56 bg-[#DDE2DF]/70" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-[4px] border border-[#DDE2DF] bg-white p-5" />
          ))}
        </div>
        <div className="h-72 rounded-[4px] border border-[#DDE2DF] bg-white p-6" />
      </div>
    </div>
  );
}
