import { cache } from "react";
import { io } from "next/cache";
import { getBackendUrl } from "../backend-url";

export type ProjectSummary = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  is_reference?: boolean;
  cover_image?: string | null;
};

export type PublishedProject = ProjectSummary & {
  challenge: string;
  approach: string;
  features: string[];
  website_url: string | null;
};

async function readProjects<T>(path: string): Promise<T | null> {
  const backend = getBackendUrl();
  if (!backend) return null;
  try {
    await io();
    const response = await fetch(new URL(path, backend), {
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    if (!response.ok) return null;
    return await response.json() as T;
  } catch {
    return null;
  }
}

export const listPublishedProjects = cache(async function listPublishedProjects() {
  return await readProjects<ProjectSummary[]>("/api/projects") || [];
});

export const getPublishedProject = cache(async function getPublishedProject(slug: string) {
  return readProjects<PublishedProject>(`/api/projects/${encodeURIComponent(slug)}`);
});
