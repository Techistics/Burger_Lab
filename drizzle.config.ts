import type { Config } from "drizzle-kit";

// Parse connection string
const DB_URL = new URL(process.env.DATABASE_URL || "");
// logger.debug("DB_URL", DB_URL);
export default {
  schema: "./db/schema",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    host: DB_URL.hostname,
    user: DB_URL.username,
    password: DB_URL.password,
    database: DB_URL.pathname.slice(1), // Remove leading '/'
    ssl: {
      rejectUnauthorized: false, // This will allow self-signed certificates
    },
  },
  verbose: true,
  strict: true,
} satisfies Config;
