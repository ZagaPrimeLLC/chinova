import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/lib/db";

/**
 * Lightweight database health check for deployment verification and uptime monitoring.
 * Returns 200 when Neon Postgres responds to `SELECT 1`, or 503 otherwise.
 */
export async function GET() {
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
