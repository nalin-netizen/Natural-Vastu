import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[72vh] flex-col items-center justify-center bg-[#F8F7F4] px-6 py-24 text-center">
      <p className="nv-eyebrow">404 · Page not found</p>
      <h1 className="nv-h1 mt-3 text-[#202422]">
        This page could not be found.
      </h1>
      <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#626A65]">
        The page you requested may have moved or is currently unavailable. Explore
        our core destinations below.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3.5">
        <Link href="/" className="nv-btn-primary">
          <span>Return home</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/book-consultation" className="nv-btn-secondary">
          <span>Book a Consultation</span>
        </Link>
      </div>

      <nav
        aria-label="Recovery Navigation"
        className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-[#D9DEDA] pt-6 text-[14px]"
      >
        <Link href="/services" className="group nv-link">
          <span>Expertise</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link href="/products" className="group nv-link">
          <span>Products</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link href="/insights" className="group nv-link">
          <span>Insights</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link href="/contact" className="group nv-link">
          <span>Contact</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
