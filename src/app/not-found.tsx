import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5F4F0] px-6 py-20 text-center">
      <p className="nv-eyebrow">404 — Page not found</p>
      <h1 className="nv-h2 mt-3 text-[#202422]">
        This page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-[16px] text-[#606762]">
        The page you requested may have moved or is currently unavailable.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-[4px] bg-[#125D60] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#123B3C]"
        >
          <span>Return home</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-[4px] border border-[#202422] bg-white px-6 py-3 text-[14px] font-medium text-[#202422] hover:bg-[#202422] hover:text-white"
        >
          <span>Contact us</span>
        </Link>
      </div>
    </div>
  );
}
