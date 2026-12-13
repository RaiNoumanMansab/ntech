import { db } from "./db.js";
import { HttpError } from "./http.js";
import { slugFromTitle } from "./slug.js";
import { changeImage } from "./media.js";

const demoSlugs = new Set(["retail-workspace", "field-service-desk", "support-inbox", "campaign-launch-kit"]);
const fields = "slug, title, category, summary, challenge, approach, features, website_url, is_reference, cover_image";

export async function listProjects(publishedOnly = false) {
  const { rows } = await db.query(
    "SELECT slug, title, category, summary, is_reference, cover_image, published FROM soft_hill.projects WHERE (NOT $1::boolean OR published) ORDER BY created_at DESC, slug",
    [publishedOnly],
  );
  return rows;
}

export async function getProject(slug, publishedOnly = false) {
  const { rows: [project] } = await db.query(
    `SELECT ${fields}, published FROM soft_hill.projects WHERE slug = $1 AND (NOT $2::boolean OR published)`,
    [slug, publishedOnly],
  );
  if (!project) throw new HttpError(404, "Project not found.");
  return project;
}

export async function deleteProject(slug) {
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const { rows: [project] } = await client.query(
      "DELETE FROM soft_hill.projects WHERE slug = $1 RETURNING cover_image", [slug],
    );
    if (!project) throw new HttpError(404, "Project not found.");
    await changeImage(client, project.cover_image, { removePhoto: true });
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

export async function saveProject(form, existingSlug, upload) {
  const slug = existingSlug || form.get("slug")?.trim() || slugFromTitle(form.get("title") || "");
  if (!slug || slug.length > 80 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || demoSlugs.has(slug)) {
    throw new HttpError(400, "Use a unique URL slug with lowercase letters, numbers and hyphens.");
  }
  const values = [["title", 100], ["category", 80], ["summary", 350], ["challenge", 2000], ["approach", 2000]]
    .map(([key, max]) => {
      const value = form.get(key)?.trim();
      if (!value || value.length > max || value.includes("\0")) throw new HttpError(400, `Enter a valid ${key}.`);
      return value;
    });
  const features = (form.get("features") || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (!features.length || features.length > 8 || features.some((line) => line.length > 200 || line.includes("\0"))) {
    throw new HttpError(400, "Enter one to eight short features, one per line.");
  }
  const published = form.get("published") === "yes";
  const websiteUrl = form.get("website_url")?.trim() || null;
  if (websiteUrl) {
    const url = URL.parse(websiteUrl);
    if (!url || url.protocol !== "https:" || url.username || url.password || websiteUrl.length > 500) {
      throw new HttpError(400, "Enter a valid HTTPS website URL.");
    }
  }
  const isReference = form.get("is_reference") === "yes";
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const { rows: [current] } = existingSlug
      ? await client.query("SELECT cover_image FROM soft_hill.projects WHERE slug = $1 FOR UPDATE", [slug])
      : { rows: [] };
    if (existingSlug && !current) throw new HttpError(404, "Project not found.");
    const coverImage = await changeImage(client, current?.cover_image, upload);
    if (existingSlug) {
      const { rowCount } = await client.query(
        `UPDATE soft_hill.projects SET title=$2, category=$3, summary=$4, challenge=$5,
         approach=$6, features=$7, website_url=$8, is_reference=$9, cover_image=$10, published=$11, updated_at=now() WHERE slug=$1`,
        [slug, ...values, features, websiteUrl, isReference, coverImage, published],
      );
      if (!rowCount) throw new HttpError(404, "Project not found.");
    } else {
      const { rowCount } = await client.query(
        `INSERT INTO soft_hill.projects (${fields}, published)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) ON CONFLICT (slug) DO NOTHING`,
        [slug, ...values, features, websiteUrl, isReference, coverImage, published],
      );
      if (!rowCount) throw new HttpError(409, "That project slug is already in use.");
    }
    await client.query("COMMIT");
    return slug;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}
