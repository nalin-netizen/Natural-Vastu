import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import { getSqliteDb } from "@/lib/db/sqlite";
import { verifyPassword } from "@/lib/security/password";
import type { AdminProfile, AdminRole } from "@/types/database";

const SESSION_COOKIE = "nv_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

let runtimeFallbackSecret: string | null = null;

function getSessionSecret(): string {
  const configured = process.env.ADMIN_SESSION_SECRET;
  if (configured && configured.length >= 32) return configured;
  if (!runtimeFallbackSecret) {
    runtimeFallbackSecret = crypto.randomBytes(32).toString("hex");
  }
  return runtimeFallbackSecret;
}

interface SessionPayload {
  uid: string;
  email: string;
  role: AdminRole;
  exp: number;
}

function signSession(payload: SessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifySignedSession(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!decoded.uid || !decoded.email || decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(): Promise<AdminProfile | null> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return null;

      const service = createSupabaseServiceClient();
      const { data: profile } = await service
        .from("admin_profiles")
        .select("*")
        .eq("id", user.id)
        .eq("is_active", true)
        .maybeSingle();

      return (profile as AdminProfile | null) ?? null;
    } catch {
      return null;
    }
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const payload = verifySignedSession(token);
  if (!payload) return null;

  const db = getSqliteDb();
  const row = db
    .prepare(
      "SELECT id, email, full_name, role, is_active, last_login_at, created_at, updated_at FROM admin_profiles WHERE id = ? AND is_active = 1"
    )
    .get(payload.uid) as Record<string, unknown> | undefined;

  if (!row) return null;
  return {
    id: String(row.id),
    email: String(row.email),
    full_name: String(row.full_name),
    role: row.role as AdminRole,
    is_active: Boolean(row.is_active),
    last_login_at: row.last_login_at ? String(row.last_login_at) : null,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function requireAdmin(
  allowedRoles: AdminRole[] = ["super_admin", "admin", "editor", "staff"]
): Promise<AdminProfile> {
  const admin = await getCurrentAdmin();
  if (!admin || !allowedRoles.includes(admin.role)) {
    redirect("/admin/login");
  }
  return admin;
}

export async function requireApiAdmin(
  allowedRoles: AdminRole[] = ["super_admin", "admin", "editor", "staff"]
): Promise<AdminProfile | null> {
  const admin = await getCurrentAdmin();
  if (!admin || !allowedRoles.includes(admin.role)) {
    return null;
  }
  return admin;
}

export async function authenticateAdminCredentials(
  email: string,
  password: string
): Promise<{ ok: boolean; admin?: AdminProfile; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });
    if (error || !data.user) {
      return { ok: false, error: "Invalid email or password." };
    }
    const service = createSupabaseServiceClient();
    const { data: profile } = await service
      .from("admin_profiles")
      .select("*")
      .eq("id", data.user.id)
      .eq("is_active", true)
      .maybeSingle();

    if (!profile) {
      await supabase.auth.signOut();
      return { ok: false, error: "Account is not authorized for admin access." };
    }

    await service
      .from("admin_profiles")
      .update({ last_login_at: new Date().toISOString() })
      .eq("id", data.user.id);

    return { ok: true, admin: profile as AdminProfile };
  }

  const db = getSqliteDb();
  const row = db
    .prepare("SELECT * FROM admin_profiles WHERE LOWER(email) = ? AND is_active = 1")
    .get(normalizedEmail) as Record<string, unknown> | undefined;

  if (!row || !verifyPassword(password, String(row.password_hash))) {
    return { ok: false, error: "Invalid email or password." };
  }

  const now = new Date().toISOString();
  db.prepare("UPDATE admin_profiles SET last_login_at = ?, updated_at = ? WHERE id = ?").run(
    now,
    now,
    String(row.id)
  );

  const admin: AdminProfile = {
    id: String(row.id),
    email: String(row.email),
    full_name: String(row.full_name),
    role: row.role as AdminRole,
    is_active: true,
    last_login_at: now,
    created_at: String(row.created_at),
    updated_at: now,
  };

  const token = signSession({
    uid: admin.id,
    email: admin.email,
    role: admin.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  });

  const cookieStore = await cookies();
  const isHttps = (process.env.NEXT_PUBLIC_SITE_URL || "").startsWith("https://");
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  return { ok: true, admin };
}

export async function signOutAdmin(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
    return;
  }

  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
