import pg from "pg";
import { readFileSync } from "node:fs";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const databaseUrl = new URL(process.env.DATABASE_URL);
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(databaseUrl.hostname);
const ca = process.env.DATABASE_CA_FILE ? readFileSync(process.env.DATABASE_CA_FILE) : undefined;
for (const key of ["sslmode", "sslcert", "sslkey", "sslrootcert", "ssl"]) databaseUrl.searchParams.delete(key);

export const db = new pg.Pool({
  connectionString: databaseUrl.toString(),
  ssl: isLocal && !ca ? false : { ca, rejectUnauthorized: true },
  max: 5,
  connectionTimeoutMillis: 15000,
  statement_timeout: 10000,
});

db.on("error", (error) => console.error("Idle database connection failed:", error.code || error.name));
