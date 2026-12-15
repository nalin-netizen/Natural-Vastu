"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { AdminProfile, AdminRole } from "@/types/database";

export function UsersManager({
  users,
  currentAdminId,
}: {
  users: AdminProfile[];
  currentAdminId: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<AdminRole>("editor");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, full_name: fullName, role, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to provision admin user.");
      } else {
        setEmail("");
        setFullName("");
        setPassword("");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (user: AdminProfile) => {
    await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, is_active: !user.is_active }),
    });
    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-[4px] border border-[#DFE3E1] bg-white lg:col-span-7">
        <div className="border-b border-[#DFE3E1] px-5 py-4">
          <h2 className="text-[15.5px] font-semibold">Provisioned Administrators</h2>
        </div>
        <ul className="divide-y divide-[#DFE3E1]">
          {users.map((u) => (
            <li key={u.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-semibold text-[#080808]">{u.full_name}</p>
                <p className="text-[13px] text-[#555B5B]">
                  {u.email} · <span className="uppercase">{u.role.replace("_", " ")}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                    u.is_active
                      ? "bg-[#F6F5F1] text-[#005B5D]"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {u.is_active ? "Active" : "Disabled"}
                </span>
                {u.id !== currentAdminId && (
                  <button
                    type="button"
                    onClick={() => toggleActive(u)}
                    className="rounded border border-[#DFE3E1] px-3 py-1 text-[12px] font-semibold"
                  >
                    {u.is_active ? "Disable" : "Enable"}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-[4px] border border-[#DFE3E1] bg-white p-6 lg:col-span-5"
      >
        <h3 className="text-[16px] font-semibold">Provision Authorized Admin</h3>
        {error && (
          <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-[13px] text-red-800">
            {error}
          </p>
        )}
        <input
          required
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <input
          required
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as AdminRole)}
          className="w-full rounded border border-[#DFE3E1] bg-white px-3 py-2 text-[13.5px]"
        >
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
          <option value="staff">Staff</option>
          <option value="super_admin">Super Admin</option>
        </select>
        <input
          required
          type="password"
          minLength={10}
          placeholder="Initial Password (min 10 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded border border-[#DFE3E1] px-3 py-2 text-[13.5px]"
        />
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003F42] px-5 py-2.5 text-[13.5px] font-semibold text-white"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>Create Admin Account</span>
        </button>
      </form>
    </div>
  );
}
