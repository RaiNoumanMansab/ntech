import type { Metadata } from "next";
import { Suspense } from "react";
import PageSkeleton from "../page-skeleton";
import PageHero from "../page-hero";
import ProjectCta from "../project-cta";
import SiteHeader from "../site-header";
import { demoProjects } from "./demo-projects";
import ProjectCards from "./project-cards";
import { listPublishedProjects, type ProjectSummary } from "./published-projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Soft Hill Technology’s demo projects for retail, field operations and AI-assisted support.",
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader page="projects" />
      <main>
        <PageHero label="Projects" description="Explore software for the everyday work of retail, operations and support teams.">
          From Workflow <em>To Working Software.</em>
        </PageHero>
        <Suspense fallback={<PageSkeleton layout="projects" />}>
          <PublishedGallery />
        </Suspense>
        <ProjectCta />
      </main>
    </>
  );
}

async function PublishedGallery() {
  const published = await listPublishedProjects();
  return published.length
    ? <ProjectGallery projects={published} title={published.every(({ is_reference }) => is_reference) ? "Website References" : "Selected Projects"} />
    : <ProjectGallery projects={demoProjects} title="Demo Projects" />;
}

function ProjectGallery({ projects, title }: { projects: readonly ProjectSummary[]; title: string }) {
  return (
    <section className="shell pt-[clamp(24px,4vw,50px)]" aria-labelledby="demo-projects">
      <h2 id="demo-projects" className="mb-5 text-(length:--font-section-title) tracking-tight">{title}</h2>
      <ProjectCards projects={projects} />
    </section>
  );
}
