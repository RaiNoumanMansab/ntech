import type { Metadata } from "next";
import Link from "next/link";
import Chevron from "../chevron";
import { industries, industryAnchor } from "../industry-catalog";
import PageHero from "../page-hero";

export const metadata: Metadata = {
  title: "Industries",
  description: "Explore sectors Soft Hill Technology supports with custom software and automation.",
};

export default function IndustriesPage() {
  return (
    <main className="industries-page">
      <PageHero label="Industries" description="Explore the sectors we support with custom software and automation.">
        Sectors We <em>Support.</em>
      </PageHero>
      <section className="section shell" aria-label="Industry catalog">
        <Link className="industries-back inline-flex items-center gap-1.5" href="/#industries"><Chevron direction="left" />Back to home</Link>
        <div className="industry-grid">
          {industries.map(([icon, title, description]) => (
            <article className="industry scroll-mt-4" id={industryAnchor(title)} key={title}>
              <span className="icon" aria-hidden="true">{icon}</span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
