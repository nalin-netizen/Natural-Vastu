import { NextRequest, NextResponse } from "next/server";
import { listConsultations, recordAuditLog } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

function csvCell(value: string | null | undefined): string {
  const raw = String(value ?? "");
  // Prevent CSV formula injection
  const safe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  const admin = await requireApiAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const status = req.nextUrl.searchParams.get("status") || undefined;
  const search = req.nextUrl.searchParams.get("q") || undefined;
  const rows = await listConsultations({ status, search });

  const header = [
    "Reference",
    "Full Name",
    "Mobile Number",
    "Email",
    "City",
    "Property Type",
    "Required Service",
    "Preferred Date",
    "Preferred Mode",
    "Status",
    "Scheduled For",
    "Follow-up Date",
    "Submitted At",
  ];

  const lines = [
    header.join(","),
    ...rows.map((r) =>
      [
        csvCell(r.reference_code),
        csvCell(r.full_name),
        csvCell(r.mobile_number),
        csvCell(r.email),
        csvCell(r.city),
        csvCell(r.property_type),
        csvCell(r.required_service),
        csvCell(r.preferred_date),
        csvCell(r.preferred_mode),
        csvCell(r.status),
        csvCell(r.scheduled_for),
        csvCell(r.follow_up_date),
        csvCell(r.created_at),
      ].join(",")
    ),
  ];

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "CONSULTATIONS_CSV_EXPORTED",
    entityType: "consultation",
    details: { count: rows.length },
  });

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="natural-vastu-consultations.csv"`,
    },
  });
}
