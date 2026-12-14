import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createHash, timingSafeEqual } from "node:crypto";
import { db } from "./db.js";
import { createSession, readSession, revokeSession, verifyAdmin } from "./auth.js";
import { adminStyles, confirmContentRemoval, contactEditor, contentEntryEditor, contentEntryView, contentList, dashboardView, enquiryView, errorView, inboxView, loginView, projectEditor, projectsView } from "./admin-view.jsx";
import { deleteEnquiry, enquiryNotifications, getEnquiry, listEnquiries, saveEnquiry, statuses, updateStatus } from "./enquiries.js";
import { createRateLimiter, html, HttpError, json, readBody, readMultipart, redirect } from "./http.js";
import { deleteProject, getProject, listProjects, saveProject } from "./projects.js";
import { deleteContentEntry, getContentEntry, getSiteContent, readContentEntry, saveContact, saveContentEntry } from "./site-content.js";
import { getPublicImage, maxUploadBytes, mediaId, readImageUpload } from "./media.js";
import { assistantHistoryView } from "./admin-view.jsx";

const port = Number(process.env.PORT || 4000);
const host = process.env.HOST || "localhost";
const adminOrigin = new URL(process.env.ADMIN_ORIGIN || `http://localhost:${port}`).origin;
const apiToken = process.env.ENQUIRY_API_TOKEN;
if (!apiToken || apiToken.length < 32) throw new Error("ENQUIRY_API_TOKEN must have at least 32 characters");
const adminStyleHash = createHash("sha256").update(adminStyles).digest("base64");
const adminLogo = await readFile(new URL("./admin-logo.webp", import.meta.url));
const adminFavicon = await readFile(new URL("./admin-favicon.png", import.meta.url));
const contentFieldsScript = await readFile(new URL("./content-fields.js", import.meta.url), "utf8");
const limitLogin = createRateLimiter(10, 15 * 60_000);
const limitEnquiries = createRateLimiter(90, 60_000);
const limitAssistant = createRateLimiter(240, 60_000);
const uuid = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
const headers = {
  "Cache-Control": "no-store",
  "Content-Security-Policy": `default-src 'none'; style-src 'self' 'sha256-${adminStyleHash}'; script-src 'self'; img-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`,
  "Referrer-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
};

function validApiToken(request) {
  const value = Buffer.from(request.headers.authorization || "");
  const expected = Buffer.from(`Bearer ${apiToken}`);
  return value.length === expected.length && timingSafeEqual(value, expected);
}

async function serve(request, response, url) {
  const { pathname, searchParams } = url;
  const { method } = request;
  if (pathname === "/api/health" && method === "GET") {
    await db.query("SELECT 1 FROM soft_hill.enquiries LIMIT 0");
    return json(response, 200, { status: "ok" });
  }
  if (method === "GET" && pathname === "/api/projects") return json(response, 200, await listProjects(true));
  const publicContent = /^\/api\/(services|blogs|contact|about)$/.exec(pathname);
  if (method === "GET" && publicContent) return json(response, 200, await getSiteContent(publicContent[1], true));
  if (method === "GET" && mediaId(pathname)) {
    const image = await getPublicImage(pathname);
    response.writeHead(200, { "Content-Type": "image/webp", "Content-Length": image.length });
    return response.end(image);
  }
  const publicProject = /^\/api\/projects\/([a-z0-9-]{1,80})$/.exec(pathname);
  if (method === "GET" && publicProject) return json(response, 200, await getProject(publicProject[1], true));
  if (pathname === "/api/enquiries" && method === "POST") {
    if (!validApiToken(request)) throw new HttpError(401, "Unauthorized.");
    limitEnquiries(request.socket.remoteAddress);
    const raw = await readBody(request, "application/json");
    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      throw new HttpError(400, "Invalid enquiry.");
    }
    await saveEnquiry(input);
    return json(response, 201, { received: true });
  }
  if (pathname === "/api/assistant" && method === "POST") {
    if (!validApiToken(request)) throw new HttpError(401, "Unauthorized.");
    limitAssistant(request.socket.remoteAddress);
    const raw = await readBody(request, "application/json", 16_384);
    let exchange;
    try { exchange = JSON.parse(raw); } catch { throw new HttpError(400, "Invalid chat message."); }
    const { id, conversationId, question, answer } = exchange ?? {};
    if (typeof id !== "string" || !uuid.test(id) || typeof conversationId !== "string" || !uuid.test(conversationId) ||
        typeof question !== "string" || !question.trim() || question.length > 300 || question.includes("\0") ||
        typeof answer?.text !== "string" || answer.text.length > 2000 || answer.text.includes("\0") ||
        !Array.isArray(answer.links) || answer.links.length > 8 ||
        answer.links.some((link) => typeof link?.title !== "string" || typeof link.href !== "string" ||
          !/^\/(services|projects|contact)(?:[\/#]|$)/.test(link.href) ||
          link.title.length > 300 || link.href.length > 300 || /\u0000/.test(link.title + link.href))) {
      throw new HttpError(400, "Invalid chat message.");
    }
    await db.query(
      "INSERT INTO soft_hill.assistant_exchanges (id, conversation_id, question, answer) VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO NOTHING",
      [id, conversationId, question, { text: answer.text, links: answer.links.map(({ title, href }) => ({ title, href })) }],
    );
    return json(response, 201, { received: true });
  }
  if (pathname === "/admin/content-fields.js" && method === "GET") {
    response.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" });
    return response.end(contentFieldsScript);
  }
  if (pathname === "/admin/style.css" && method === "GET") {
    response.writeHead(200, { "Content-Type": "text/css; charset=utf-8" });
    return response.end(adminStyles);
  }
  if (pathname === "/admin/logo.webp" && method === "GET") {
    response.writeHead(200, { "Content-Type": "image/webp", "Content-Length": adminLogo.length });
    return response.end(adminLogo);
  }
  if (pathname === "/admin/favicon.png" && method === "GET") {
    response.writeHead(200, { "Content-Type": "image/png", "Content-Length": adminFavicon.length });
    return response.end(adminFavicon);
  }
  if (pathname === "/" && method === "GET") return redirect(response, "/admin");
  if (pathname !== "/admin" && !pathname.startsWith("/admin/")) throw new HttpError(404, "Page not found.");
  if (method === "POST" && request.headers.origin !== adminOrigin) throw new HttpError(403, "Request origin not allowed.");

  if (pathname === "/admin/login") {
    if (method === "GET") return html(response, 200, loginView());
    if (method === "POST") {
      limitLogin(request.socket.remoteAddress);
      const form = new URLSearchParams(await readBody(request, "application/x-www-form-urlencoded"));
      const username = form.get("username")?.trim() || "";
      const password = form.get("password") || "";
      const adminId = username.length <= 80 && password.length <= 256 && await verifyAdmin(username, password);
      if (!adminId) return html(response, 401, loginView("Username or password is incorrect."));
      return redirect(response, "/admin", await createSession(adminId));
    }
  }
  if (!await readSession(request)) return redirect(response, "/admin/login");
  if (pathname === "/admin/chats" && method === "GET") {
    const requested = Number(searchParams.get("page"));
    const page = Number.isSafeInteger(requested) && requested > 0 ? Math.min(requested, 100000) : 1;
    const { rows } = await db.query(
      "SELECT conversation_id, question, answer, created_at FROM soft_hill.assistant_exchanges ORDER BY created_at DESC, id DESC LIMIT 51 OFFSET $1",
      [(page - 1) * 50],
    );
    return html(response, 200, assistantHistoryView(rows.slice(0, 50), page, rows.length > 50));
  }
  if (pathname === "/admin/enquiries/notifications" && method === "GET") {
    const after = searchParams.get("after") || "0";
    if (!/^\d{1,18}$/.test(after)) throw new HttpError(400, "Invalid message cursor.");
    return json(response, 200, await enquiryNotifications(after));
  }
  const query = (searchParams.get("q") || "").trim().slice(0, 120);
  const keyword = query.toLowerCase();
  const matchesSearch = (entry) => [entry.title, entry.category, entry.role, entry.summary]
    .join(" ").toLowerCase().includes(keyword);
  const contentRoute = /^\/admin\/content\/(services|blogs|about)(?:\/(new)|\/entry\/([a-z0-9-]{1,80})(?:\/(edit|delete))?)?$/.exec(pathname);
  if (contentRoute) {
    const [, section, creating, slug, action] = contentRoute;
    const base = "/admin/content/" + section;
    if (method === "GET") {
      if (creating) return html(response, 200, contentEntryEditor(section));
      if (!slug) return html(response, 200, contentList(section, (await getSiteContent(section)).filter(matchesSearch), searchParams.has("saved"), query));
      const entry = await getContentEntry(section, slug);
      if (action === "edit") return html(response, 200, contentEntryEditor(section, entry, true));
      if (action === "delete") return html(response, 200, confirmContentRemoval("Delete entry", entry.title + " will be removed from the website.", base + "/entry/" + slug));
      return html(response, 200, contentEntryView(section, entry));
    }
    if (method === "POST" && action === "delete") {
      await deleteContentEntry(section, slug);
      return redirect(response, base + "?saved");
    }
    if (method === "POST" && (creating || action === "edit")) {
      const takesImage = section === "about" || section === "blogs";
      const form = takesImage
        ? await readMultipart(request, maxUploadBytes + 1_048_576)
        : new URLSearchParams(await readBody(request, "application/x-www-form-urlencoded", 1_048_576));
      const entry = readContentEntry(section, form, slug);
      try {
        const photo = takesImage ? await readImageUpload(form, section === "about") : undefined;
        await saveContentEntry(section, entry, slug, photo);
        return redirect(response, base + "?saved");
      } catch (error) {
        if (!(error instanceof HttpError) || error.status === 404) throw error;
        return html(response, error.status, contentEntryEditor(section, entry, Boolean(slug), error.message));
      }
    }
  }

  const contactPath = "/admin/content/contact";
  if (pathname === contactPath) {
    if (method === "GET") return html(response, 200, contactEditor(await getSiteContent("contact"), "", searchParams.has("saved")));
    if (method === "POST") {
      const form = new URLSearchParams(await readBody(request, "application/x-www-form-urlencoded"));
      try {
        await saveContact(form);
        return redirect(response, contactPath + "?saved");
      } catch (error) {
        if (!(error instanceof HttpError)) throw error;
        return html(response, error.status, contactEditor(Object.fromEntries(form), error.message));
      }
    }
  }
  if (pathname === contactPath + "/clear") {
    if (method === "GET") return html(response, 200, confirmContentRemoval("Clear contact details", "This removes all public contact details and social links.", contactPath));
    if (method === "POST") {
      await saveContact(null);
      return redirect(response, contactPath + "?saved");
    }
  }

  if (pathname === "/admin/logout" && method === "POST") return redirect(response, "/admin/login", await revokeSession(request));
  if (pathname === "/admin" && method === "GET" && !searchParams.has("status") && !searchParams.has("page")) {
    return html(response, 200, dashboardView());
  }
  if ((pathname === "/admin/enquiries" || pathname === "/admin") && method === "GET") {
    const requested = searchParams.get("status");
    const status = Object.hasOwn(statuses, requested) ? requested : "all";
    const requestedPage = Number(searchParams.get("page"));
    const page = Number.isSafeInteger(requestedPage) ? Math.max(1, Math.min(5000, requestedPage)) : 1;
    return html(response, 200, inboxView({ ...await listEnquiries(status, page, query), status, page, query, deleted: searchParams.has("deleted") }));
  }
  if (pathname === "/admin/projects" && method === "GET") return html(response, 200, projectsView((await listProjects()).filter(matchesSearch), searchParams.has("saved"), query, searchParams.has("deleted")));
  const projectRemoval = /^\/admin\/projects\/([a-z0-9-]{1,80})\/delete$/.exec(pathname);
  if (projectRemoval) {
    const [, slug] = projectRemoval;
    if (method === "GET") {
      const project = await getProject(slug);
      return html(response, 200, confirmContentRemoval("Delete project", `“${project.title}” will be permanently deleted.`, "/admin/projects"));
    }
    if (method === "POST") {
      await deleteProject(slug);
      return redirect(response, "/admin/projects?deleted");
    }
  }
  const projectEdit = /^\/admin\/projects\/([a-z0-9-]{1,80})\/edit$/.exec(pathname);
  if (pathname === "/admin/projects/new" || projectEdit) {
    const slug = projectEdit?.[1];
    if (method === "GET") return html(response, 200, projectEditor(slug ? await getProject(slug) : null, "", searchParams.has("saved")));
    if (method === "POST") {
      const upload = await readMultipart(request, maxUploadBytes + 65_536);
      const form = new URLSearchParams([...upload].filter(([, value]) => typeof value === "string"));
      try {
        const saved = await saveProject(form, slug, await readImageUpload(upload));
        if (!slug && request.headers["x-admin-modal"] === "1") return redirect(response, "/admin/projects?saved");
        return redirect(response, `/admin/projects/${saved}/edit?saved`);
      } catch (error) {
        if (!(error instanceof HttpError) || error.status === 404) throw error;
        const values = Object.fromEntries(form);
        return html(response, error.status, projectEditor({
          ...values, slug, slugInput: values.slug, features: (values.features || "").split(/\r?\n/),
          published: values.published === "yes", is_reference: values.is_reference === "yes",
        }, error.message));
      }
    }
  }

  const detail = /^\/admin\/enquiries\/([1-9]\d{0,14})(?:\/(status|delete))?$/.exec(pathname);
  if (detail) {
    const [, id, action] = detail;
    if (!action && method === "GET") return html(response, 200, enquiryView(await getEnquiry(id), searchParams.has("saved")));
    if (action === "delete" && method === "GET") {
      const enquiry = await getEnquiry(id);
      return html(response, 200, confirmContentRemoval("Delete message", `The message from ${enquiry.name} will be permanently deleted.`, "/admin/enquiries"));
    }
    if (action === "delete" && method === "POST") {
      await deleteEnquiry(id);
      return redirect(response, "/admin/enquiries?deleted");
    }
    if (action === "status" && method === "POST") {
      const form = new URLSearchParams(await readBody(request, "application/x-www-form-urlencoded"));
      await updateStatus(id, form.get("status"));
      return redirect(response, `/admin/enquiries/${id}?saved`);
    }
  }
  throw new HttpError(404, "Page not found.");
}

const server = createServer(async (request, response) => {
  for (const [key, value] of Object.entries(headers)) response.setHeader(key, value);
  let url;
  try {
    url = new URL(request.url, adminOrigin);
    await serve(request, response, url);
  } catch (error) {
    const known = error instanceof HttpError;
    if (!known) console.error("Request failed:", error.code || error.name);
    const status = known ? error.status : 503;
    const message = known ? error.message : "The service is temporarily unavailable.";
    if (url?.pathname.startsWith("/api/")) return json(response, status, { error: message });
    return html(response, status, errorView(message));
  }
});

server.requestTimeout = 15_000;
server.headersTimeout = 10_000;
server.listen(port, host, () => console.log(`Soft Hill backend listening at ${adminOrigin}`));

for (const signal of ["SIGTERM", "SIGINT"]) {
  process.once(signal, () => server.close(() => { void db.end(); }));
}
