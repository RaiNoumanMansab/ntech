import { db } from "./db.js";
import { HttpError } from "./http.js";
import { slugFromTitle } from "./slug.js";
import { changeImage } from "./media.js";

export const contentSections = { services: "Services", blogs: "Blogs", contact: "Contact Us", about: "About Us" };
export const contactLabels = {
  email: "Email", phone: "Phone", whatsapp: "WhatsApp number", address: "Address",
  hours: "Working hours", facebook: "Facebook URL", instagram: "Instagram URL", x: "X URL",
};

const isSlug = (value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= 80;
const value = (form, key) => {
  const field = form.get(key);
  return typeof field === "string" ? field.trim() : "";
};

export async function getSiteContent(section, publicOnly = false) {
  let { rows: [row] } = await db.query(
    "SELECT content FROM soft_hill.site_content WHERE section = $1", [section],
  );
  // Fallback if migration 009_about_section.sql has not run yet on an existing database.
  if (!row && section === "about") {
    ({ rows: [row] } = await db.query(
      "SELECT content FROM soft_hill.site_content WHERE section = 'team'",
    ));
  }
  if (!row) throw new HttpError(404, "Content section not found.");
  if (publicOnly && section !== "contact") return row.content.filter((entry) => entry.published !== false);
  return row.content;
}

export async function getContentEntry(section, slug) {
  const entry = (await getSiteContent(section)).find((item) => item.slug === slug);
  if (!entry) throw new HttpError(404, "Entry not found.");
  return entry;
}

export function readContentEntry(section, form, existingSlug) {
  if (section === "about") {
    const title = value(form, "title");
    return {
      slug: existingSlug || slugFromTitle(title), title,
      role: value(form, "role"), linkedin: value(form, "linkedin"),
      email: value(form, "email"), instagram: value(form, "instagram"),
      bio: value(form, "bio"),
      published: form.get("published") === "yes",
    };
  }
  const headings = form.getAll("heading");
  const bodies = form.getAll("body");
  const blocks = headings.map((heading, index) => [heading.trim(), bodies[index]?.trim() || ""])
    .filter(([heading, body]) => heading || body);
  const entry = {
    slug: existingSlug || value(form, "slug") || slugFromTitle(value(form, "title")),
    title: value(form, "title"),
    summary: value(form, "summary"),
    published: form.get("published") === "yes",
  };
  return section === "services" ? {
    ...entry, symbol: value(form, "symbol") || "✦", introduction: value(form, "introduction"),
    relatedProjects: value(form, "relatedProjects").split(/\r?\n/).map((line) => line.trim()).filter(Boolean),
    deliverables: blocks,
  } : { ...entry, category: value(form, "category"), sections: blocks };
}

async function changeEntries(section, change) {
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const { rows: [row] } = await client.query(
      "SELECT content FROM soft_hill.site_content WHERE section = $1 FOR UPDATE", [section],
    );
    await client.query(
      "UPDATE soft_hill.site_content SET content = $2::jsonb, updated_at = now() WHERE section = $1",
      [section, JSON.stringify(await change(row.content, client))],
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

function validateContentEntry(section, entry) {
  if (!isSlug(entry.slug)) throw new HttpError(400, "Use a name or title that can form a page address.");
  if (section === "about") {
    const url = URL.parse(entry.linkedin);
    if (!entry.title || entry.title.length > 100 || entry.role.length > 100 || entry.linkedin.length > 250 ||
      url?.origin !== "https://www.linkedin.com" || url.username || url.password ||
      !/^\/in\/[a-z0-9-]+\/?$/i.test(url.pathname) || url.search || url.hash) {
      throw new HttpError(400, "Enter a name, an optional role, and a LinkedIn profile link in the form https://www.linkedin.com/in/name.");
    }
    if (entry.bio.length > 1200) throw new HttpError(400, "Keep the bio under 1,200 characters.");
    if (entry.email && (entry.email.length > 254 || !validEmail(entry.email))) {
      throw new HttpError(400, "Enter a valid public email address.");
    }
    if (entry.instagram) {
      const instagram = URL.parse(entry.instagram);
      if (entry.instagram.length > 250 || instagram?.origin !== "https://www.instagram.com" ||
        instagram.username || instagram.password || instagram.search || instagram.hash ||
        !/^\/[a-z0-9._]+\/?$/i.test(instagram.pathname)) {
        throw new HttpError(400, "Enter an Instagram profile link in the form https://www.instagram.com/name.");
      }
    }
    return;
  }
  const blocks = section === "services" ? entry.deliverables : entry.sections;
  if (!entry.title || entry.title.length > 150 || !entry.summary || entry.summary.length > 600) {
    throw new HttpError(400, "Enter a title and summary within the field limits.");
  }
  if (!blocks.length || blocks.length > 16 || blocks.some(([heading, body]) =>
    !heading || heading.length > 200 || !body || body.length > 12000)) {
    throw new HttpError(400, "Enter one to sixteen complete headings and descriptions.");
  }
  if (section === "services" && (!entry.symbol || entry.symbol.length > 20 || !entry.introduction ||
    entry.introduction.length > 4000 || entry.relatedProjects.length > 8 || !entry.relatedProjects.every(isSlug))) {
    throw new HttpError(400, "Enter a symbol, introduction and up to eight related project slugs.");
  }
  if (section === "blogs" && (!entry.category || entry.category.length > 80)) {
    throw new HttpError(400, "Enter a category of up to 80 characters.");
  }
}

export async function saveContentEntry(section, entry, existingSlug, upload) {
  validateContentEntry(section, entry);
  await changeEntries(section, async (entries, client) => {
    const index = entries.findIndex((item) => item.slug === entry.slug);
    if (existingSlug && index < 0) throw new HttpError(404, "Entry not found.");
    if (!existingSlug && index >= 0) throw new HttpError(409, "That slug is already in use.");
    if (section === "about" || section === "blogs") {
      entry.photo = await changeImage(client, entries[index]?.photo, upload);
    }
    if (existingSlug) entries[index] = entry;
    else entries.push(entry);
    return entries;
  });
}

export async function deleteContentEntry(section, slug) {
  await changeEntries(section, async (entries, client) => {
    const remaining = entries.filter((entry) => entry.slug !== slug);
    if (remaining.length === entries.length) throw new HttpError(404, "Entry not found.");
    if (section === "about" || section === "blogs") {
      await changeImage(client, entries.find((entry) => entry.slug === slug)?.photo, { removePhoto: true });
    }
    return remaining;
  });
}

function validHttps(value) {
  const url = URL.parse(value);
  return url?.protocol === "https:" && !url.username && !url.password;
}

function validEmail(value) {
  return /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(value);
}

export async function saveContact(form) {
  const content = Object.fromEntries(Object.keys(contactLabels).map((key) => [key, form ? value(form, key) : ""]));
  for (const key of ["phone", "whatsapp"]) {
    const number = content[key].replace(/[\s().-]/g, "");
    if (!content[key]) continue;
    const international = /^0\d{10}$/.test(number) ? `+92${number.slice(1)}` : number.replace(/^00/, "+");
    const digits = international.replace(/^\+/, "");
    if (!/^[1-9]\d{6,14}$/.test(digits)) {
      throw new HttpError(400, `Enter a valid ${contactLabels[key].toLowerCase()}.`);
    }
    content[key] = key === "phone" ? `+${digits}` : digits;
  }
  const rules = {
    email: validEmail,
    facebook: validHttps, instagram: validHttps, x: validHttps,
  };
  for (const [field, value] of Object.entries(content)) {
    if (value.length > 500 || (value && rules[field] && !rules[field](value))) {
      throw new HttpError(400, `Enter a valid ${contactLabels[field].toLowerCase()}.`);
    }
  }
  await db.query(
    "UPDATE soft_hill.site_content SET content = $1::jsonb, updated_at = now() WHERE section = 'contact'",
    [JSON.stringify(content)],
  );
}
