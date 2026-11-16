import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getAppointmentRequestsAdmin } from "@/lib/db/queries";

function csvEscape(val: unknown): string {
  const str = String(val ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await getAppointmentRequestsAdmin();
  const header = [
    "ID",
    "Full Name",
    "Phone",
    "Email",
    "Preferred Contact",
    "Format",
    "Preferred Date",
    "Preferred Time",
    "Status",
    "Note",
    "Created At",
  ].join(",");

  const lines = rows.map((r) =>
    [
      r.id,
      r.fullName,
      r.phone,
      r.email,
      r.preferredContact,
      r.consultationType,
      r.preferredDate,
      r.preferredTime,
      r.status,
      r.note ?? "",
      r.createdAt.toISOString(),
    ]
      .map(csvEscape)
      .join(",")
  );

  const csv = [header, ...lines].join("\r\n");
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="chinova-appointments.csv"',
    },
  });
}
