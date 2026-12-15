"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { LogoLockup } from "@/components/brand/LogoLockup";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Sign in failed.");
        setLoading(false);
        return;
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to request reset.");
      } else {
        setInfo(data.message || "Reset instructions sent.");
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F5F1] px-4 py-12">
      <div className="w-full max-w-md rounded-[4px] border border-[#DFE3E1] bg-white p-8">
        <div className="mb-8 flex justify-center">
          <LogoLockup
            companyName="Natural Vastu"
            tagline="ADMINISTRATION"
            logoUrl="/images/natural-vastu-logo.png"
            href="/"
          />
        </div>

        <div className="mb-6 flex items-center gap-2 border-b border-[#DFE3E1] pb-4">
          <Lock className="h-4 w-4 text-[#005B5D]" aria-hidden="true" />
          <h1 className="text-[18px] font-semibold text-[#080808]">
            {resetMode ? "Reset Administrator Password" : "Authorized Admin Sign In"}
          </h1>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-[4px] border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
          >
            {error}
          </div>
        )}

        {info && (
          <div className="mb-4 rounded-[4px] border border-[#005B5D] bg-[#F8F8F6] px-4 py-3 text-[13.5px] text-[#003F42]">
            {info}
          </div>
        )}

        {!resetMode ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin_email" className="block text-[13.5px] font-semibold text-[#080808]">
                Admin Email
              </label>
              <input
                id="admin_email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-[4px] border border-[#DFE3E1] px-3.5 py-2.5 text-[14.5px] focus:border-[#005B5D] focus:outline-none"
                placeholder="admin@naturalvastu.com"
              />
            </div>

            <div>
              <label htmlFor="admin_password" className="block text-[13.5px] font-semibold text-[#080808]">
                Password
              </label>
              <input
                id="admin_password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[4px] border border-[#DFE3E1] px-3.5 py-2.5 text-[14.5px] focus:border-[#005B5D] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#005B5D] disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{loading ? "Signing In..." : "Sign In"}</span>
            </button>

            <div className="flex items-center justify-between pt-2 text-[13px]">
              <button
                type="button"
                onClick={() => {
                  setResetMode(true);
                  setError(null);
                  setInfo(null);
                }}
                className="font-medium text-[#005B5D] hover:underline"
              >
                Forgot password?
              </button>
              <Link href="/" className="text-[#555B5B] hover:text-[#080808]">
                Return to website
              </Link>
            </div>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label htmlFor="reset_email" className="block text-[13.5px] font-semibold text-[#080808]">
                Registered Admin Email
              </label>
              <input
                id="reset_email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-[4px] border border-[#DFE3E1] px-3.5 py-2.5 text-[14.5px]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#005B5D] disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Send Password Reset Link</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setResetMode(false);
                setError(null);
                setInfo(null);
              }}
              className="block w-full text-center text-[13px] font-medium text-[#005B5D] hover:underline"
            >
              Back to Sign In
            </button>
          </form>
        )}

        <p className="mt-6 border-t border-[#DFE3E1] pt-4 text-center text-[12px] text-[#555B5B]">
          Public registration is disabled. Access is strictly limited to provisioned
          Natural Vastu administrators.
        </p>
      </div>
    </div>
  );
}
