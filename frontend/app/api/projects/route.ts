import { proxyBackendGet } from "../_proxy";

export function GET() {
  return proxyBackendGet("/api/projects", "Unable to load projects right now. Please try again.");
}
