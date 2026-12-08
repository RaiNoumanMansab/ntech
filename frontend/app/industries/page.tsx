import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "../industry-catalog";

export const metadata: Metadata = {
  title: "Industries",
  description: "Explore sectors Soft Hill Technology supports with custom software and automation.",
};

export default function IndustriesPage() {
  return (
    <main className="section shell industries-page">
      <Link className="industries-back" href="/#industries"><span aria-hidden="true">← </span>Back to home</Link>
      <h1 className="industries-page-title">Sectors We Support</h1>
      <div className="industry-grid">
        {industries.map(([icon, title, description]) => (
          <article className="industry" key={title}>
            <span className="icon" aria-hidden="true">{icon}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
