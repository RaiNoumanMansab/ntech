import type { MetadataRoute } from "next";
import { listPublishedProjects } from "./projects/published-projects";
import { siteUrl } from "./seo";
import { getSiteContent } from "./site-content";

const publicPages = ["/", "/about", "/services", "/projects", "/blogs", "/industries", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, blogs, projects] = await Promise.all([
    getSiteContent("services"),
    getSiteContent("blogs"),
    listPublishedProjects(),
  ]);
  const pages = [
    ...publicPages,
    ...(services || []).map(({ slug }) => `/services/${encodeURIComponent(slug)}`),
    ...(blogs || []).map(({ slug }) => `/blogs/${encodeURIComponent(slug)}`),
    ...projects.map(({ slug }) => `/projects/${encodeURIComponent(slug)}`),
  ];
  return Array.from(new Set(pages), (path) => ({ url: new URL(path, siteUrl).href }));
}
