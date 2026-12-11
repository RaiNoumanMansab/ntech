import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageSkeleton from "../../page-skeleton";
import Chevron from "../../chevron";
import PageHero from "../../page-hero";
import ProjectCta from "../../project-cta";
import { listPublishedProjects } from "../../projects/published-projects";
import { projectCatalog } from "../../projects/demo-projects";
import SiteHeader from "../../site-header";
import { getSiteContent } from "../../site-content";

type DetailPageProps = { params: Promise<{ slug: string }> };

async function findService(slug: string) {
  const service = (await getSiteContent("services"))?.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const service = await findService((await params).slug);
  return pageMetadata(`/services/${encodeURIComponent(service.slug)}`, service.title, service.summary);
}

export default function ServiceDetailPage({ params }: DetailPageProps) {
  return (
    <>
      <SiteHeader page="service-detail" />
      <main>
        <Suspense fallback={<PageSkeleton layout="detail" />}>
          <ServiceDetail params={params} />
        </Suspense>
        <ProjectCta />
      </main>
    </>
  );
}

async function ServiceDetail({ params }: DetailPageProps) {
  const { title, summary, introduction, deliverables, relatedProjects } = await findService((await params).slug);
  const catalog = [...projectCatalog, ...await listPublishedProjects()];
  const projects = relatedProjects.flatMap((slug) => {
    const project = catalog.find((entry) => entry.slug === slug);
    return project ? [project] : [];
  });

  return (
    <>
      <PageHero label="Our Services" description={summary}>{title}</PageHero>
      <section className="shell pt-[clamp(26px,4vw,48px)]" aria-labelledby="service-scope">
        <Link href="/services#service-catalog" className="inline-flex gap-2 text-sm font-semibold text-accent hover:underline"><Chevron direction="left" /> All services</Link>
        <h2 id="service-scope" className="mt-4 text-(length:--font-section-title)">What We Can Build</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted">{introduction}</p>
        <ul className="mt-5 grid gap-3 min-[760px]:grid-cols-3">
          {deliverables.map(([heading, description]) => (
            <li key={heading} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="text-(length:--font-item-title) text-accent">{heading}</h3>
              <p className="mt-2 leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell mt-[clamp(24px,4vw,42px)] border-t border-line pt-5" aria-labelledby="related-projects">
        <h2 id="related-projects" className="text-[clamp(1.4rem,2.8vw,2rem)] leading-tight">Related Projects</h2>
        <ul className="mt-3 grid gap-3 min-[650px]:grid-cols-2">
          {projects.map(({ slug, title: projectTitle, category }) => (
            <li key={slug}>
              <Link className="group flex min-h-17 h-full items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 hover:border-[#c39c80]" href={`/projects/${slug}`}>
                <div>
                  <p className="text-xs font-semibold text-accent">Demo Project · {category}</p>
                  <h3 className="mt-1 text-base leading-snug text-ink">{projectTitle}</h3>
                </div>
                <span className="text-accent" aria-hidden="true"><Chevron /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
