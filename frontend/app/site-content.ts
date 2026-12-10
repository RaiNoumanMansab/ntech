import { cache } from "react";

type CatalogEntry = { slug: string; title: string; summary: string };
type TextPairs = [heading: string, body: string][];

type Service = CatalogEntry & {
  symbol: string;
  introduction: string;
  deliverables: TextPairs;
  relatedProjects: string[];
};

type Post = CatalogEntry & { category: string; sections: TextPairs; photo?: string | null };

type Contact = Partial<Record<
  "email" | "phone" | "whatsapp" | "address" | "hours" | "facebook" | "instagram" | "x", string
>>;

type TeamMember = {
  slug: string; title: string; role?: string; bio?: string; photo?: string;
  linkedin: string; email?: string; instagram?: string;
};

type Content = { services: Service[]; blogs: Post[]; contact: Contact; team: TeamMember[] };

export const getSiteContent = cache(async function getSiteContent<Key extends keyof Content>(section: Key): Promise<Content[Key] | null> {
  const backend = process.env.BACKEND_URL;
  if (!backend) return null;

  try {
    const response = await fetch(new URL(`/api/${section}`, backend), {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok ? await response.json() as Content[Key] : null;
  } catch {
    return null;
  }
});
