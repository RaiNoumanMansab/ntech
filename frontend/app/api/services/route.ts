import { proxyBackendGet } from "../_proxy";

export function GET() {
  return proxyBackendGet("/api/services", "Unable to load services right now. Please try again.");
}
