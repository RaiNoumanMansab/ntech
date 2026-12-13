import { db } from "./db.js";
import { HttpError } from "./http.js";

export const statuses = {
  new: "New",
  in_progress: "In progress",
  closed: "Closed",
};
export const pageSize = 20;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function saveEnquiry(input) {
  const name = field(input?.name, 100, "Name");
  const email = field(input?.email, 254, "Email");
  const phone = field(input?.phone, 50, "Phone");
  const message = field(input?.message, 1500, "Message");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Enter a valid email address.");
  if (!/^\+?[\d ().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
    throw new HttpError(400, "Enter a valid phone number.");
  }
  if (typeof input?.requestId !== "string" || !uuidPattern.test(input.requestId)) {
    throw new HttpError(400, "Invalid request ID.");
  }

  await db.query(
    `INSERT INTO soft_hill.enquiries (name, email, phone, message, request_id)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (request_id) DO NOTHING`,
    [name, email, phone, message, input.requestId],
  );
}

function field(value, max, label) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max || value.includes("\0")) {
    throw new HttpError(400, `${label} is required and must be at most ${max} characters.`);
  }
  return value.trim();
}

export async function enquiryNotifications(after) {
  const { rows: [summary] } = await db.query(
    `SELECT count(*) FILTER (WHERE status = 'new')::int AS unread,
            count(*) FILTER (WHERE id > $1)::int AS received,
            COALESCE(max(id), 0)::text AS "latestId"
       FROM soft_hill.enquiries`,
    [after],
  );
  return summary;
}

export async function listEnquiries(status, page, query = "") {
  const { rows } = await db.query(
    `SELECT id, name, email, status, created_at FROM soft_hill.enquiries
     WHERE ($1::text IS NULL OR status = $1)
       AND ($4 = '' OR strpos(lower(concat_ws(' ', name, email, phone, message)), lower($4)) > 0)
     ORDER BY created_at DESC, id DESC LIMIT $2 OFFSET $3`,
    [status === "all" ? null : status, pageSize + 1, (page - 1) * pageSize, query],
  );
  return { enquiries: rows.slice(0, pageSize), hasNext: rows.length > pageSize };
}

export async function deleteEnquiry(id) {
  const { rowCount } = await db.query("DELETE FROM soft_hill.enquiries WHERE id = $1", [id]);
  if (!rowCount) throw new HttpError(404, "Message not found.");
}

export async function getEnquiry(id) {
  const { rows: [enquiry] } = await db.query(
    "SELECT id, name, email, phone, message, status, created_at FROM soft_hill.enquiries WHERE id = $1", [id],
  );
  if (!enquiry) throw new HttpError(404, "Enquiry not found.");
  return enquiry;
}

export async function updateStatus(id, status) {
  if (!Object.hasOwn(statuses, status)) throw new HttpError(400, "Invalid status.");
  const { rowCount } = await db.query(
    "UPDATE soft_hill.enquiries SET status = $1, updated_at = now() WHERE id = $2", [status, id],
  );
  if (!rowCount) throw new HttpError(404, "Enquiry not found.");
}
