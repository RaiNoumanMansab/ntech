import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { db } from "./db.js";

const derive = promisify(scrypt);
const duration = 8 * 60 * 60;
export const cookieName = "soft_hill_admin";

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await derive(password, salt, 64);
  return `${salt}:${hash.toString("hex")}`;
}

export async function verifyAdmin(username, password) {
  const { rows: [admin] } = await db.query(
    "SELECT id, password_hash FROM soft_hill.admin_users WHERE username = $1",
    [username],
  );
  const [salt, hash] = (admin?.password_hash || `${"0".repeat(32)}:${"0".repeat(128)}`).split(":");
  const entered = await derive(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return expected.length === entered.length && timingSafeEqual(entered, expected) ? admin?.id : undefined;
}

function tokenHash(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function getSessionToken(request) {
  const value = request.headers.cookie?.match(/(?:^|;\s*)soft_hill_admin=([a-f0-9]{64})(?:;|$)/)?.[1];
  return value || null;
}

export async function readSession(request) {
  const token = getSessionToken(request);
  if (!token) return null;
  const { rows: [admin] } = await db.query(
    `SELECT admin_users.id, username FROM soft_hill.admin_sessions
     JOIN soft_hill.admin_users ON admin_users.id = admin_sessions.admin_id
     WHERE token_hash = $1 AND expires_at > now()`,
    [tokenHash(token)],
  );
  return admin || null;
}

export async function createSession(adminId) {
  const token = randomBytes(32).toString("hex");
  await db.query(
    "INSERT INTO soft_hill.admin_sessions (token_hash, admin_id, expires_at) VALUES ($1, $2, now() + make_interval(secs => $3))",
    [tokenHash(token), adminId, duration],
  );
  return sessionCookie(token, duration);
}

export async function revokeSession(request) {
  const token = getSessionToken(request);
  if (token) await db.query("DELETE FROM soft_hill.admin_sessions WHERE token_hash = $1", [tokenHash(token)]);
  return sessionCookie("", 0);
}

function sessionCookie(token, maxAge) {
  const secure = process.env.ADMIN_ORIGIN?.startsWith("https:") ? "; Secure" : "";
  return `${cookieName}=${token}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}
