import { getBackendUrl } from "../backend-url";

const maxBytes = 16_384;

export async function forwardSubmission(request: Request, endpoint: string) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Request origin not allowed." }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json" || !request.body) {
    return Response.json({ error: "Invalid enquiry." }, { status: 415 });
  }

  const backendUrl = getBackendUrl();
  const token = process.env.ENQUIRY_API_TOKEN?.trim();
  if (!backendUrl || !token) return unavailable();

  try {
    const reader = request.body.getReader();
    const body = new Uint8Array(maxBytes);
    let length = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > maxBytes) {
        void reader.cancel().catch(() => {});
        return Response.json({ error: "Enquiry is too large." }, { status: 413 });
      }
      body.set(value, length);
      length += value.length;
    }

    const result = await fetch(new URL(endpoint, backendUrl), {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: body.subarray(0, length),
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    if (result.status === 201) return Response.json({ received: true }, { status: 201 });
    if ([400, 413, 429].includes(result.status)) return Response.json(await result.json(), { status: result.status });
    return unavailable();
  } catch {
    return unavailable();
  }
}

function unavailable() {
  return Response.json({ error: "Unable to send your enquiry right now. Please try again." }, { status: 503 });
}
