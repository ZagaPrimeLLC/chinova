import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";
import { validateServerEnv } from "@/lib/env";
import { hasDatabase } from "./static-content";

let cachedDb: NeonHttpDatabase<typeof schema> | null = null;

/**
 * Retry transient network/cold-start fetch failures against Neon HTTP
 * so parallel Server Component queries don't fail on momentary connection blips.
 */
async function fetchWithRetry(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const delays = [150, 400];
  let lastError: unknown;

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      return await fetch(input, init);
    } catch (error) {
      lastError = error;
      if (attempt < delays.length) {
        await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
      }
    }
  }

  throw lastError;
}

export function getDb(): NeonHttpDatabase<typeof schema> {
  if (cachedDb) return cachedDb;

  if (!hasDatabase()) {
    // No database configured. Public content comes from static-content.ts.
    // Answer every query with zero rows so routes that are prerendered at
    // build time (for example /admin) do not fail the build.
    neonConfig.fetchFunction = async () =>
      new Response(
        JSON.stringify({
          fields: [],
          rows: [],
          command: "SELECT",
          rowCount: 0,
          rowAsArray: true,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    cachedDb = drizzle(neon("postgresql://nodb:nodb@nodb.invalid/nodb"), {
      schema,
    });
    return cachedDb;
  }

  validateServerEnv();
  const url = process.env.DATABASE_URL!;

  neonConfig.fetchFunction = fetchWithRetry;
  const sql = neon(url);
  cachedDb = drizzle(sql, { schema });
  return cachedDb;
}

export * from "@/db/schema";
