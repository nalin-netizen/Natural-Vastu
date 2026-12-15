"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CalendarClock,
  FileText,
  FolderTree,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Package,
  Settings,
  ShieldAlert,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { LogoLockup } from "@/components/brand/LogoLockup";
import { cn } from "@/lib/utils";
import type { AdminProfile, WebsiteSettings } from "@/types/database";

const navSections = [
  {
    label: "Overview",
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/consultations", label: "Consultations", icon: CalendarClock },
      { href: "/admin/enquiries", label: "Product & Course Enquiries", icon: Inbox },
    ],
  },
  {
    label: "Content & Catalogue",
    items: [
      { href: "/admin/services", label: "Services", icon: Briefcase },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: FolderTree },
      { href: "/admin/courses", label: "Courses", icon: BookOpen },
      { href: "/admin/insights", label: "Insights / Blog", icon: FileText },
      { href: "/admin/case-studies", label: "Case Studies", icon: Sparkles },
      { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
      { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
      { href: "/admin/media", label: "Media Library", icon: ImageIcon },
    ],
  },
  {
    label: "Configuration & Security",
    items: [
      { href: "/admin/pages", label: "Pages", icon: FileText },
      { href: "/admin/seo", label: "SEO Metadata", icon: Globe },
      { href: "/admin/settings", label: "Website Settings", icon: Settings },
      { href: "/admin/users", label: "Admin Users", icon: Users },
      { href: "/admin/audit-logs", label: "Audit Logs", icon: ShieldAlert },
    ],
  },
];

export function AdminShell({
  admin,
  settings,
  pageTitle,
  children,
}: {
  admin: AdminProfile;
  settings: WebsiteSettings;
  pageTitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-[#F8F8F6] text-[#080808]">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-68 flex-col border-r border-[#DFE3E1] bg-white transition-transform duration-200 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-18 items-center justify-between border-b border-[#DFE3E1] px-5">
          <LogoLockup
            companyName={settings.company_name}
            tagline="ADMIN CONSOLE"
            logoUrl={settings.logo_transparent_url || settings.logo_url}
            href="/admin/dashboard"
          />
          <button
            type="button"
            className="rounded p-1.5 text-[#555B5B] lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Admin Navigation">
          {navSections.map((section) => (
            <div key={section.label}>
              <p className="px-3 text-[11px] font-semibold tracking-[0.12em] text-[#555B5B] uppercase">
                {section.label}
              </p>
              <ul className="mt-2 space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-[4px] px-3 py-2 text-[13.5px] font-medium transition-colors",
                          active
                            ? "bg-[#003F42] text-white"
                            : "text-[#080808] hover:bg-[#F6F5F1] hover:text-[#005B5D]"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#DFE3E1] p-4">
          <div className="mb-3 rounded-[4px] bg-[#F6F5F1] px-3 py-2.5">
            <p className="truncate text-[13px] font-semibold text-[#080808]">
              {admin.full_name}
            </p>
            <p className="truncate text-[11.5px] text-[#555B5B]">
              {admin.email} · {admin.role.replace("_", " ")}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#DFE3E1] bg-white px-3 py-2 text-[13px] font-semibold text-[#080808] transition-colors hover:border-[#080808]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#DFE3E1] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded border border-[#DFE3E1] p-2 text-[#080808] lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#005B5D] uppercase">
                Natural Vastu Admin
              </p>
              <h1 className="text-[17px] font-semibold text-[#080808]">{pageTitle}</h1>
            </div>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE3E1] px-4 py-1.5 text-[13px] font-semibold text-[#080808] hover:border-[#005B5D] hover:text-[#005B5D]"
          >
            <span>View Live Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
