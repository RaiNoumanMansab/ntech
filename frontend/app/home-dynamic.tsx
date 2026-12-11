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

  const isHorizontal = items.length <= 2;
  const gridClass = items.length === 1
    ? "mx-auto grid max-w-2xl"
    : items.length === 2
      ? "mx-auto grid max-w-5xl gap-4 md:grid-cols-2"
      : "mx-auto grid max-w-5xl gap-4 md:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={gridClass}>
      {items.map((project, index) => (
        <li key={project.slug} className="min-w-0">
          <Link
            href={`/projects/${project.slug}`}
            className={`group relative h-full overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top_right,#7447553b,transparent_62%),linear-gradient(155deg,#302033,#1b121e_82%)] p-2.5 text-on-dark shadow-[0_18px_38px_-14px_#07030ae6] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[radial-gradient(ellipse_at_top_right,#8c556547,transparent_62%),linear-gradient(155deg,#37253a,#1e1422_82%)] hover:shadow-[0_24px_48px_-14px_#050208] ${isHorizontal ? "grid grid-cols-[120px_1fr] items-stretch gap-3.5 sm:grid-cols-[175px_1fr] sm:gap-4 sm:p-3" : "flex flex-col gap-3"}`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-champagne/8 to-transparent motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:translate-x-full" />
            <div className={`relative overflow-hidden rounded-xl bg-night [&>div]:h-full [&>div]:w-full [&>div]:min-h-0 [&_img]:object-cover [&_img]:object-top motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105 ${isHorizontal ? "min-h-28 sm:min-h-33" : "h-36"}`}>
              <ProjectPreview
                project={project}
                imageSizes={isHorizontal ? "(min-width: 640px) 180px, 120px" : "(min-width: 1024px) 330px, (min-width: 768px) 50vw, 100vw"}
              />
            </div>
            <div className={`flex min-w-0 flex-1 flex-col justify-between ${isHorizontal ? "py-0.5 pr-1" : "px-1 pb-0.5"}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex min-w-0 items-center gap-1.5 text-[0.65rem] font-semibold tracking-widest text-champagne uppercase">
                  <span className="size-1.5 shrink-0 rounded-full bg-champagne shadow-[0_0_6px_#efd3a5]" aria-hidden="true" />
                  <span className="truncate">{project.is_reference ? "Reference" : "Case Study"} · {project.category}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 font-mono text-[0.65rem] font-semibold tracking-widest text-champagne/45 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="my-1.5">
                <h3 className="truncate text-[1.06rem] leading-snug font-semibold tracking-tight text-on-dark transition-colors group-hover:text-champagne sm:text-[1.14rem]">
                  {project.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[0.8rem] leading-relaxed text-muted-on-dark">
                  {project.summary}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1.5">
                <span className="text-[0.65rem] font-semibold tracking-widest text-champagne/80 uppercase transition-colors group-hover:text-champagne">
                  {project.is_reference ? "Explore reference" : "View case study"}
                </span>
                <span aria-hidden="true" className="grid size-6.5 shrink-0 place-items-center rounded-full bg-champagne/12 text-champagne transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-champagne group-hover:text-ink">
                  <Chevron />
                </span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
