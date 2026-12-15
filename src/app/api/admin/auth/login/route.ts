import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog } from "@/lib/db/repository";
import { authenticateAdminCredentials } from "@/lib/security/auth";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import { adminLoginSchema } from "@/lib/validation/schemas";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    const ipHash = hashIp(ip);

    // Brute-force protection: max 5 login attempts per 10 minutes per IP
    const rate = checkRateLimit(`admin-login:${ipHash}`, 5, 10 * 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many login attempts. Try again in ${rate.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid credentials" },
        { status: 400 }
      );
    }

    const auth = await authenticateAdminCredentials(
      parsed.data.email,
      parsed.data.password
    );
    if (!auth.ok || !auth.admin) {
      await recordAuditLog({
        actorEmail: parsed.data.email.toLowerCase(),
        action: "ADMIN_LOGIN_FAILED",
        entityType: "auth",
        ipAddress: ipHash,
      });
      return NextResponse.json(
        { ok: false, error: auth.error || "Invalid credentials" },
        { status: 401 }
      );
    }

    await recordAuditLog({
      actorId: auth.admin.id,
      actorEmail: auth.admin.email,
      action: "ADMIN_LOGIN_SUCCESS",
      entityType: "auth",
      ipAddress: ipHash,
    });

    return NextResponse.json({ ok: true, role: auth.admin.role });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Login failed" },
      { status: 500 }
    );
  }
}
