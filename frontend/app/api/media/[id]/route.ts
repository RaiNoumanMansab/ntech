const photoIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export async function GET(request: Request, { params }: RouteContext<"/api/team-photos/[id]">) {
  const { id } = await params;
  if (!photoIdPattern.test(id)) return new Response(null, { status: 404 });

  try {
    const backend = process.env.BACKEND_URL;
    if (!backend) return new Response(null, { status: 503 });
    const response = await fetch(new URL(new URL(request.url).pathname.startsWith("/api/team-photos/") ? `/api/team-photos/${id}` : `/api/media/${id}`, backend), {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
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
