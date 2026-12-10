import { randomBytes } from "node:crypto";
import { writeFile, unlink } from "node:fs/promises";
import { db } from "./db.js";
import { hashPassword } from "./auth.js";

const username = process.env.ADMIN_USERNAME || "admin";
const password = randomBytes(24).toString("base64url");
const credentialsFile = new URL("../.env.admin-access", import.meta.url);
let createdFile = false;
try {
  await writeFile(credentialsFile, `Username: ${username}\nPassword: ${password}\n`, { flag: "wx", mode: 0o600 });
  createdFile = true;
  await db.query("INSERT INTO soft_hill.admin_users (username, password_hash) VALUES ($1, $2)", [username, await hashPassword(password)]);
  console.log("Admin created. Read .env.admin-access locally and store the credentials securely.");
} catch (error) {
  if (createdFile) await unlink(credentialsFile).catch(() => {});
  console.error("Admin setup failed:", error.code || error.name);
  process.exitCode = 1;
} finally {
  await db.end();
}
