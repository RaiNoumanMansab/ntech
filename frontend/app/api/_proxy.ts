const noStore = { "Cache-Control": "no-store" };

export function unavailableJson(message: string) {
  return Response.json({ error: message }, { status: 503, headers: noStore });
}

export async function proxyBackendGet(path: string, errorMessage: string) {
  const backend = process.env.BACKEND_URL;
  if (!backend) return unavailableJson(errorMessage);

  try {
    const response = await fetch(new URL(path, backend), {
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return unavailableJson(errorMessage);
    const data = await response.json();
    return Response.json(data, { status: response.status, headers: noStore });
  } catch {
    return unavailableJson(errorMessage);
  }
}
