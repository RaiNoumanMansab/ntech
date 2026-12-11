import type { Metadata } from "next";

export const siteName = "Soft Hill Technology";
export const homeTitle = "Soft Hill Technology | Software Design & Development";
export const siteDescription = "Soft Hill Technology builds custom software, web and mobile apps, business systems and integrations.";
export const siteUrl = new URL(process.env.SITE_URL || "https://frontend-omega-opal-69.vercel.app");

export function pageMetadata(path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata {
  const absoluteTitle = path === "/" ? title : `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName,
      url: path,
      title: absoluteTitle,
      description,
      images: [{ url: "/social-preview", width: 1200, height: 630, alt: siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle,
      description,
      images: [{ url: "/social-preview", alt: siteName }],
    },
  };
}
