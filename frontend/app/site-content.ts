import { cache } from "react";
import { io } from "next/cache";
import { getBackendUrl } from "./backend-url";

type CatalogEntry = { slug: string; title: string; summary: string };
type TextPairs = [heading: string, body: string][];

export type Service = CatalogEntry & {
  symbol: string;
  introduction: string;
  deliverables: TextPairs;
  relatedProjects: string[];
};

export type Post = CatalogEntry & { category: string; sections: TextPairs; photo?: string | null };

export type Contact = Partial<Record<
  "email" | "phone" | "whatsapp" | "address" | "hours" | "facebook" | "instagram" | "x", string
>>;

export type AboutProfile = {
  slug: string; title: string; role?: string; bio?: string; photo?: string;
  linkedin: string; email?: string; instagram?: string;
};

type Content = { services: Service[]; blogs: Post[]; contact: Contact; about: AboutProfile[] };

export const getSiteContent = cache(async function getSiteContent<Key extends keyof Content>(section: Key): Promise<Content[Key] | null> {
  const backend = getBackendUrl();
  if (!backend) return null;

  try {
    await io();
    const response = await fetch(new URL(`/api/${section}`, backend), {
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    return response.ok ? await response.json() as Content[Key] : null;
  } catch {
    return null;
  }
});
