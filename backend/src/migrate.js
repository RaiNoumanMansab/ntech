import { readdir, readFile } from "node:fs/promises";
import { db } from "./db.js";

let client;
try {
  client = await db.connect();
  await client.query("BEGIN");
  await client.query("SELECT pg_advisory_xact_lock(70215175)");
  await client.query(`CREATE SCHEMA IF NOT EXISTS soft_hill;
    CREATE TABLE IF NOT EXISTS soft_hill.migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
  const directory = new URL("../migrations/", import.meta.url);
  const files = (await readdir(directory)).filter((name) => /^\d+_.+\.sql$/.test(name)).sort();
  const { rows } = await client.query("SELECT name FROM soft_hill.migrations");
  const applied = new Set(rows.map(({ name }) => name));
  for (const name of files) {
    if (applied.has(name)) continue;
    await client.query(await readFile(new URL(name, directory), "utf8"));
    await client.query("INSERT INTO soft_hill.migrations (name) VALUES ($1)", [name]);
  }
  await client.query("COMMIT");
  console.log("Soft Hill database schema is ready.");
} catch (error) {
  if (client) await client.query("ROLLBACK").catch(() => {});
  console.error("Migration failed:", error.code || error.name);
  process.exitCode = 1;
} finally {
  client?.release();
  await db.end();
}
