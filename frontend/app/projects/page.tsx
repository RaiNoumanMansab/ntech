import { pageMetadata } from "../seo";
import PageHero from "../page-hero";
import ProjectCta from "../project-cta";
import SiteHeader from "../site-header";
import PublishedGallery from "./published-gallery";

export const metadata = pageMetadata("/projects", "Projects", "Explore Soft Hill Technology’s demo projects for retail, field operations and AI-assisted support.");

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader page="projects" />
      <main>
        <PageHero label="Projects" description="Explore software for the everyday work of retail, operations and support teams.">
          From Workflow <em>To Working Software.</em>
        </PageHero>
        <PublishedGallery />
        <ProjectCta />
      </main>
    </>
  );
}
