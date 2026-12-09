import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Chevron from "../../chevron";
import PageHero from "../../page-hero";
import ProjectCta from "../../project-cta";
import SiteHeader from "../../site-header";
import { projectCatalog } from "../demo-projects";
import ProjectPreview from "../project-preview";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectCatalog.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  const project = projectCatalog.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = findProject((await params).slug);
  return { title: project.title, description: project.summary };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <>
      <SiteHeader page="project-detail" />
      <main>
        <Suspense fallback={<p className="shell py-12" role="status">Loading project…</p>}>
          <ProjectDetail params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function ProjectDetail({ params }: ProjectPageProps) {
  const project = findProject((await params).slug);
  return (
    <>
      <PageHero label={`Demo Project · ${project.category}`} description={project.summary}>{project.title}</PageHero>
      <div className="shell pt-[clamp(24px,4vw,50px)]">
        <Link className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline" href="/projects">
          <Chevron direction="left" /> All Projects
        </Link>
        <div className="mt-5 grid gap-6 min-[850px]:grid-cols-[1fr_1fr]">
          <div className="self-start overflow-hidden rounded-2xl">
            <ProjectPreview project={project} />
          </div>
          <div className="grid content-start gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-7">
            <section><h2 className="text-xl text-ink">The Challenge</h2><p className="mt-2 leading-relaxed text-muted">{project.challenge}</p></section>
            <section><h2 className="text-xl text-ink">The Approach</h2><p className="mt-2 leading-relaxed text-muted">{project.approach}</p></section>
            <section>
              <h2 className="text-xl text-ink">Key Features</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted marker:text-accent">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
          </div>
        </div>
      </div>
      <ProjectCta />
    </>
  );
}
