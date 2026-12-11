export function getBackendUrl(): string | null {
  const raw = process.env.BACKEND_URL?.trim().replace(/^['"]|['"]$/g, "");
  if (!raw) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}
