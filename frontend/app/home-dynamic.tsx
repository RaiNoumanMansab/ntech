"use client";

import Link from "next/link";
import Chevron from "./chevron";
import PageSkeleton from "./page-skeleton";
import ProjectPreview from "./projects/project-preview";
import type { ProjectSummary } from "./projects/published-projects";
import { ServiceCards } from "./service-cards";
import type { Service } from "./site-content";
import { useApiData } from "./use-api-data";

export function HomeServices() {
  const services = useApiData<Service[]>("/api/services");
  if (services === undefined) return <PageSkeleton layout="home" />;
  return <ServiceCards items={(Array.isArray(services) ? services : []).slice(0, 3)} />;
}

export function FeaturedProjects() {
  const projects = useApiData<ProjectSummary[]>("/api/projects");
  if (projects === undefined) return <PageSkeleton layout="featured" />;
  const items = (Array.isArray(projects) ? projects : []).slice(0, 3);
  if (!items.length) return null;

  return (
    <ul className="grid gap-4 min-[680px]:grid-cols-2 min-[950px]:grid-cols-3">
      {items.map((project) => (
        <li key={project.slug} className="min-w-0">
          <Link href={`/projects/${project.slug}`} className="group grid h-full grid-rows-[auto_1fr] gap-3 overflow-hidden rounded-2xl border border-line bg-surface bg-[radial-gradient(ellipse_at_top_right,#f2dfcb80,transparent_68%)] p-5 text-ink transition-colors hover:border-[#bc9179]">
            <div className="aspect-[8/3] overflow-hidden rounded-lg bg-champagne/25 [&>div]:h-full [&>div]:min-h-0 [&_img]:object-center motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105">
              <ProjectPreview project={project} imageSizes="(min-width: 1520px) 430px, (min-width: 950px) 33vw, (min-width: 680px) 50vw, 100vw" />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">{project.is_reference ? "Reference · " : ""}{project.category}</p>
                <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.65rem)] leading-tight tracking-tight">{project.title}</h3>
                <p className="mt-1.5 max-w-[50ch] text-sm leading-relaxed text-muted">{project.summary}</p>
              </div>
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-accent transition-colors group-hover:bg-champagne">
                <Chevron />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
