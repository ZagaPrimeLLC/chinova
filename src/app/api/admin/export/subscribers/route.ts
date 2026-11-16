import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getSubscribersAdmin } from "@/lib/db/queries";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await getSubscribersAdmin();
  const header = "ID,Email,Active,Subscribed At";
  const lines = rows.map((r) =>
    [r.id, r.email, r.isActive ? "true" : "false", r.subscribedAt.toISOString()]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(",")
  );

  const csv = [header, ...lines].join("\r\n");
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="chinova-subscribers.csv"',
    },
  });
}
