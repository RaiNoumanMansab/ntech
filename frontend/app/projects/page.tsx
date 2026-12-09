import type { Metadata } from "next";
import Link from "next/link";
import CardAction from "../card-action";
import PageHero from "../page-hero";
import ProjectCta from "../project-cta";
import SiteHeader from "../site-header";
import { demoProjects } from "./demo-projects";
import ProjectPreview from "./project-preview";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Soft Hill Technology’s demo projects for retail, field operations and AI-assisted support.",
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader page="projects" />
      <main>
        <PageHero label="Projects" description="Explore sample products for the everyday work of retail, operations and support teams.">
          From Workflow <em>To Working Software.</em>
        </PageHero>
        <section className="shell pt-[clamp(24px,4vw,50px)]" aria-labelledby="demo-projects">
          <h2 id="demo-projects" className="mb-5 text-(length:--font-section-title) tracking-tight">Demo Projects</h2>
          <ul className="grid gap-4 min-[950px]:grid-cols-3">
            {demoProjects.map((project) => (
              <li key={project.slug} className="min-w-0 min-[950px]:row-span-2 min-[950px]:grid min-[950px]:grid-rows-subgrid">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group grid h-full min-w-0 grid-rows-[auto_1fr] overflow-hidden rounded-2xl border border-line bg-surface hover:border-[#bc9179] min-[620px]:max-[949px]:grid-cols-[1fr_1fr] min-[620px]:max-[949px]:grid-rows-1 min-[950px]:row-span-2 min-[950px]:grid-rows-subgrid min-[950px]:gap-y-0"
                >
                  <ProjectPreview project={project} compact />
                  <div className="flex min-w-0 flex-col gap-2.5 border-t border-line px-5 py-4 min-[620px]:max-[949px]:border-t-0 min-[620px]:max-[949px]:border-l">
                    <span className="flex items-center gap-2 text-xs font-bold tracking-widest text-accent uppercase">
                      <span className="h-px w-5 bg-[#b78962]" aria-hidden="true" />
                      {project.category}
                    </span>
                    <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] leading-tight tracking-tight text-ink">{project.title}</h3>
                    <p className="max-w-[45ch] leading-relaxed text-muted">{project.summary}</p>
                    <CardAction label="Explore Project" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <ProjectCta />
      </main>
    </>
  );
}
