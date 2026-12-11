"use client";

import PageSkeleton from "../page-skeleton";
import { useApiData } from "../use-api-data";
import { demoProjects } from "./demo-projects";
import ProjectCards from "./project-cards";
import type { ProjectSummary } from "./published-projects";

function ProjectGallery({ projects, title }: { projects: readonly ProjectSummary[]; title: string }) {
  return (
    <section className="shell pt-[clamp(24px,4vw,50px)]" aria-labelledby="demo-projects">
      <h2 id="demo-projects" className="mb-5 text-(length:--font-section-title) tracking-tight">{title}</h2>
      <ProjectCards projects={projects} />
    </section>
  );
}

export default function PublishedGallery() {
  const published = useApiData<ProjectSummary[]>("/api/projects");
  if (published === undefined) return <PageSkeleton layout="projects" />;

  const items = Array.isArray(published) ? published : [];
  return items.length
    ? <ProjectGallery projects={items} title={items.every(({ is_reference }) => is_reference) ? "Website References" : "Selected Projects"} />
    : <ProjectGallery projects={demoProjects} title="Demo Projects" />;
}
