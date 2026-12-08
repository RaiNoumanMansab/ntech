import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCards, services } from "../service-cards";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore software development, AI automation, integrations and digital services from Soft Hill Technology.",
};

export default function ServicesPage() {
  return (
    <main className="section dark-section services-page">
      <div className="shell">
        <Link className="services-back" href="/#services"><span aria-hidden="true">← </span>Back to home</Link>
        <h1 className="services-page-title">Explore our services</h1>
        <ServiceCards items={services} heading="h2" />
        <div className="services-actions">
          <Link className="button primary" href="/contact">START A PROJECT <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </main>
  );
}
