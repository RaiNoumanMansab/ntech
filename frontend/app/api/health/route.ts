import { proxyBackendGet } from "../_proxy";

export function GET() {
  return proxyBackendGet("/api/health", "Backend service is unavailable.");
}
