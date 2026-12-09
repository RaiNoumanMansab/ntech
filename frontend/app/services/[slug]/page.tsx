import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Chevron from "../../chevron";
import PageHero from "../../page-hero";
import ProjectCta from "../../project-cta";
import SiteHeader from "../../site-header";
import { serviceCatalog } from "../service-details";

type DetailPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceCatalog.map(({ slug }) => ({ slug }));
}

function findService(slug: string) {
  const service = serviceCatalog.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const service = findService((await params).slug);
  return { title: service.title, description: service.summary };
}

export default function ServiceDetailPage({ params }: DetailPageProps) {
  return (
    <>
      <SiteHeader page="service-detail" />
      <main>
        <Suspense fallback={<p role="status" className="shell py-12">Loading service…</p>}>
          <ServiceDetail params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function ServiceDetail({ params }: DetailPageProps) {
  const { title, summary, introduction, deliverables } = findService((await params).slug);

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
      <ProjectCta />
    </>
  );
}
