import { proxyBackendGet } from "../_proxy";

export function GET() {
  return proxyBackendGet("/api/contact", "Unable to load contact details right now. Please try again.");
}
