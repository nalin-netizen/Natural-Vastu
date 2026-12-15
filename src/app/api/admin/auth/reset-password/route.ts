import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";

const resetSchema = z.object({ email: z.string().trim().email() });

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
  const rate = checkRateLimit(`reset:${hashIp(ip)}`, 3, 15 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: false, error: "Too many reset requests." }, { status: 429 });
  }

  const body = await req.json();
  const parsed = resetSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Valid email required." }, { status: 400 });
  }

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    await supabase.auth.resetPasswordForEmail(parsed.data.email.toLowerCase(), {
      redirectTo: `${siteUrl}/admin/login`,
    });
  }

  // Always return neutral confirmation to prevent email enumeration
  return NextResponse.json({
    ok: true,
    message:
      "If an authorized administrator account matches that email, password reset instructions will be dispatched.",
  });
}
