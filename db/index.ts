// db/index.ts
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("Missing DATABASE_URL env variable");
}

const pool = new Pool({
  connectionString,
  // Optionally: ssl: { rejectUnauthorized: false } depending on provider
});

export const db = drizzle(pool);
