import { proxyBackendGet } from "../../_proxy";

const slugPattern = /^[a-z0-9-]{1,80}$/;

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugPattern.test(slug)) {
    return Response.json({ error: "Project not found." }, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  return proxyBackendGet(`/api/projects/${encodeURIComponent(slug)}`, "Unable to load project right now. Please try again.");
}
