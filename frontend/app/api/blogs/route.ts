import { proxyBackendGet } from "../_proxy";

export function GET() {
  return proxyBackendGet("/api/blogs", "Unable to load articles right now. Please try again.");
}
