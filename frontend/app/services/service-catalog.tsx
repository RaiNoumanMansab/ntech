"use client";

import Link from "next/link";
import CardAction from "../card-action";
import Chevron from "../chevron";
import PageSkeleton from "../page-skeleton";
import type { Service } from "../site-content";
import { useApiData } from "../use-api-data";

export default function ServiceCatalog() {
  const serviceCatalog = useApiData<Service[]>("/api/services");
  if (serviceCatalog === undefined) return <PageSkeleton layout="services" />;
  if (!Array.isArray(serviceCatalog)) return <p role="status">Services are temporarily unavailable.</p>;

  return (
    <ul className="grid gap-3.5 min-[560px]:grid-cols-2 min-[1100px]:grid-cols-4">
      {serviceCatalog.map(({ symbol, title, summary, slug }) => (
        <li key={slug} className="min-w-0">
          <Link
            href={`/services/${slug}`}
            className="group relative isolate flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-surface bg-[radial-gradient(ellipse_at_top_right,#f2dfcb80,transparent_68%)] p-5 hover:border-[#c39c80] sm:p-6"
          >
            <span className="pointer-events-none absolute inset-0 -z-10 -translate-x-full bg-linear-to-r from-transparent via-[#e6bc894d] to-transparent motion-safe:pointer-fine:transition-transform motion-safe:pointer-fine:duration-700 motion-safe:pointer-fine:group-hover:translate-x-full" aria-hidden="true" />
            <span
              className="grid size-12 place-items-center rounded-xl border border-[#9e7488] bg-linear-to-br from-[#895d73] to-[#4d324b] text-lg font-semibold text-champagne motion-safe:pointer-fine:transition-transform motion-safe:pointer-fine:duration-300 motion-safe:pointer-fine:group-hover:-translate-y-1"
              aria-hidden="true"
            >
              {symbol === "↗" ? <Chevron direction="up-right" /> : symbol}
            </span>
            <div>
              <h2 className="text-(length:--font-item-title) leading-snug text-ink">{title}</h2>
              <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-muted">{summary}</p>
            </div>
            <CardAction label="Explore Service" className="-translate-x-2 translate-y-3.5 sm:translate-y-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
