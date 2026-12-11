import { pageMetadata } from "../seo";
import PageHero from "../page-hero";
import ProjectCta from "../project-cta";
import SiteHeader from "../site-header";
import ServiceCatalog from "./service-catalog";

export const metadata = pageMetadata("/services", "Services", "Explore software development, AI automation, integrations and digital services from Soft Hill Technology.");

export default function ServicesPage() {
  return (
    <>
      <SiteHeader page="services" />
      <main>
        <PageHero
          label="Our Services"
          description="From custom apps to connected business systems, we build software around how your team works."
        >
          Software That <em>Moves Work Forward.</em>
        </PageHero>
        <section className="shell pt-[clamp(28px,5vw,62px)]" aria-label="Service catalog" id="service-catalog">
          <ServiceCatalog />
        </section>
        <ProjectCta />
      </main>
    </>
  );
}
