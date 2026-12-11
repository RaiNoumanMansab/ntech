import { getBackendUrl } from "../backend-url";

const noStore = { "Cache-Control": "no-store" };

export function unavailableJson(message: string) {
  return Response.json({ error: message }, { status: 503, headers: noStore });
}

export async function proxyBackendGet(path: string, errorMessage: string) {
  if (!process.env.BACKEND_URL?.trim()) {
    return unavailableJson(`${errorMessage} (BACKEND_URL is not configured.)`);
  }
  const backend = getBackendUrl();
  if (!backend) {
    return unavailableJson(`${errorMessage} (BACKEND_URL is invalid.)`);
  }

  try {
    const response = await fetch(new URL(path, backend), {
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return unavailableJson(errorMessage);
    const data = await response.json();
    return Response.json(data, { status: response.status, headers: noStore });
  } catch (error) {
    const code = error && typeof error === "object" && "cause" in error && error.cause && typeof error.cause === "object" && "code" in error.cause
      ? String(error.cause.code)
      : error instanceof Error ? error.name : "UNKNOWN";
    console.error("Backend proxy error:", path, code);
    return unavailableJson(`${errorMessage} (${code})`);
  }
}
