export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readBytes(request, type, maxBytes) {
  if (request.headers["content-type"]?.split(";")[0].trim() !== type) {
    throw new HttpError(415, "Unsupported content type.");
  }
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length;
    if (bytes > maxBytes) throw new HttpError(413, "Request is too large.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export async function readBody(request, type, maxBytes = 16_384) {
  return (await readBytes(request, type, maxBytes)).toString("utf8");
}

export async function readMultipart(request, maxBytes) {
  const bytes = await readBytes(request, "multipart/form-data", maxBytes);
  try {
    return await new Response(bytes, { headers: { "Content-Type": request.headers["content-type"] } }).formData();
  } catch {
    throw new HttpError(400, "Invalid upload form.");
  }
}

export function json(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

export function html(response, status, value) {
  response.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
  response.end(value);
}

export function redirect(response, location, cookie) {
  response.writeHead(303, { Location: location, ...(cookie ? { "Set-Cookie": cookie } : {}) });
  response.end();
}

export function createRateLimiter(maximum, windowMs) {
  const attempts = new Map();
  const clearExpired = setInterval(() => {
    for (const [key, entry] of attempts) {
      if (entry.until <= Date.now()) attempts.delete(key);
    }
  }, windowMs);
  clearExpired.unref();

  return (key) => {
    const now = Date.now();
    const entry = attempts.get(key);
    if (!entry || entry.until <= now) {
      attempts.set(key, { count: 1, until: now + windowMs });
      return;
    }
    if (++entry.count > maximum) throw new HttpError(429, "Too many requests. Try again later.");
  };
}
