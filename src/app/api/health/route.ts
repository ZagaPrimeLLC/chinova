import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { hasDatabase } from "@/lib/db/static-content";

/**
 * Lightweight database health check for deployment verification and uptime monitoring.
 * Returns 200 when Neon Postgres responds to `SELECT 1`, or 503 otherwise.
 */
export async function GET() {
  if (!hasDatabase()) {
    return NextResponse.json(
      { status: "ok", db: "not_configured" },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const db = getDb();
    await db.execute(sql`SELECT 1`);

    return NextResponse.json(
      { status: "ok", db: "connected" },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch {
    return NextResponse.json(
      { status: "error", db: "disconnected" },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
