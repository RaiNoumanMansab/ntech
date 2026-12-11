import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { db } from "./db.js";
import { HttpError } from "./http.js";

export const maxUploadBytes = 5 * 1024 * 1024;
const id = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const mediaPath = new RegExp(`^/api/(?:media|team-photos)/(${id})$`);

export function mediaId(path) {
  return mediaPath.exec(path || "")?.[1];
}

export async function prepareImage(file, portrait) {
  if (!file || (file instanceof File && file.size === 0 && !file.name)) return null;
  if (!(file instanceof File) || !file.size || file.size > maxUploadBytes) {
    throw new HttpError(400, "Choose an image file up to 5 MB.");
  }
  try {
    const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25_000_000 });
    const { format } = await image.metadata();
    if (!["jpeg", "png", "webp"].includes(format)) throw new Error("Unsupported format");
    image.rotate();
    if (portrait) image.resize(512, 512, { fit: "cover" });
    else image.resize({ width: 1600, height: 1200, fit: "inside", withoutEnlargement: true });
    return await image.webp({ quality: 85 }).toBuffer();
  } catch {
    throw new HttpError(400, "Upload a valid JPG, PNG or WebP image up to 25 megapixels.");
  }
}

export async function readImageUpload(form, portrait = false) {
  return { image: await prepareImage(form.get("photo"), portrait), removePhoto: form.get("removePhoto") === "yes" };
}

export async function changeImage(client, previous, { image, removePhoto } = {}) {
  if (!image && !removePhoto) return previous || null;
  const previousId = mediaId(previous);
  if (previousId) await client.query("DELETE FROM soft_hill.media_images WHERE id = $1", [previousId]);
  if (!image) return null;

  const newId = randomUUID();
  await client.query("INSERT INTO soft_hill.media_images (id, image) VALUES ($1, $2)", [newId, image]);
  return `/api/media/${newId}`;
}

export async function getPublicImage(path) {
  const { rows: [row] } = await db.query(
    `SELECT media.image FROM soft_hill.media_images AS media
     WHERE media.id = $1 AND (
       EXISTS (SELECT 1 FROM soft_hill.projects WHERE cover_image = $2 AND published)
       OR EXISTS (
         SELECT 1 FROM soft_hill.site_content AS section
         CROSS JOIN LATERAL jsonb_array_elements(
           CASE WHEN section.section IN ('about', 'team', 'blogs') THEN section.content ELSE '[]'::jsonb END
         ) AS entry
         WHERE entry->>'photo' = $2 AND entry->'published' IS DISTINCT FROM 'false'::jsonb
       )
     )`,
    [mediaId(path), path],
  );
  if (!row) throw new HttpError(404, "Image not found.");
  return row.image;
}
