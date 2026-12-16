import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F8F7F4] px-6 py-20 text-center">
      <p className="nv-eyebrow">404 · Page not found</p>
      <h1 className="nv-h2 mt-3 text-[#202422]">
        This page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-[16px] text-[#626A65]">
        The page you requested may have moved or is currently unavailable.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-4">
        <Link href="/" className="nv-btn-primary">
          <span>Return home</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/contact" className="nv-btn-secondary">
          <span>Contact us</span>
        </Link>
      </div>
    </div>
  );
}
