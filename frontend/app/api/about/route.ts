import { proxyBackendGet } from "../_proxy";

export function GET() {
  return proxyBackendGet("/api/about", "Unable to load about details right now. Please try again.");
}
