import { getBackendUrl } from "../../../backend-url";

const photoIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export async function GET(_request: Request, { params }: RouteContext<"/api/media/[id]">) {
  const { id } = await params;
  if (!photoIdPattern.test(id)) return new Response(null, { status: 404 });

  try {
    const backend = getBackendUrl();
    if (!backend) return new Response(null, { status: 503 });
    const response = await fetch(new URL(`/api/media/${id}`, backend), {
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    if (response.status === 404) return new Response(null, { status: 404 });
    if (!response.ok || response.headers.get("content-type") !== "image/webp") {
      return new Response(null, { status: 503 });
    }
    return new Response(response.body, {
      headers: { "Content-Type": "image/webp", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
