import Image from "next/image";
import type { DemoProject } from "./demo-projects";
import type { ProjectSummary } from "./published-projects";

export default function ProjectPreview({ project, compact = false, imageSizes }: {
  project: DemoProject | ProjectSummary;
  compact?: boolean;
  imageSizes?: string;
}) {
  if (!("preview" in project)) {
    if (project.cover_image) {
      return (
        <div className="relative aspect-[8/5] w-full overflow-hidden bg-night">
          <Image
            src={project.cover_image}
            alt={`${project.title} cover`}
            fill
            unoptimized={project.cover_image.startsWith("/api/media/")}
            sizes={imageSizes ?? (compact ? "(min-width: 950px) 33vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 65vw, 100vw")}
            className="object-cover object-top"
          />
        </div>
      );
    }
    return (
      <div className="grid min-h-35 content-end gap-2 bg-linear-to-br from-[#5b3954] to-night p-5 text-on-dark sm:p-7" aria-hidden="true">
        <div className="h-px w-9 bg-champagne" />
        <p className="text-xs font-semibold tracking-wide text-champagne uppercase">{project.category}</p>
        <p className="text-[clamp(1.2rem,3vw,2rem)] leading-tight font-semibold">{project.title}</p>
      </div>
    );
  }
  const { preview } = project;
  const { label, stats, activity, panel } = preview;

  return (
    <div className={`relative isolate grid min-h-0 place-items-center overflow-hidden bg-linear-to-br ${compact ? "px-4 py-3 sm:px-6 sm:py-4 min-[950px]:items-stretch" : "p-5 sm:px-10 sm:py-8"} ${panel}`} aria-hidden="true">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#ffffff12_1px,transparent_1px),linear-gradient(90deg,#ffffff12_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_top_right,#000,transparent_76%)]" />
      <div className={`relative w-full max-w-130 ${compact ? "" : "before:absolute before:inset-0 before:-z-10 before:translate-x-2 before:translate-y-2 before:rounded-xl before:border before:border-white/25 before:bg-white/10"}`}>
        <div className={`flex h-full flex-col rounded-xl border border-white/20 bg-[#fffaf5] text-ink motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 ${compact ? "" : "shadow-[0_14px_26px_#0004]"}`}>
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
            <span className="size-1.5 rounded-full bg-accent/60" />
            <span className="size-1.5 rounded-full bg-accent/30" />
            <span className="size-1.5 rounded-full bg-accent/20" />
            <span className="ml-1.5 text-xs font-semibold">{project.title}</span>
          </div>
          <div className={`grid flex-1 grid-rows-[auto_1fr_auto] ${compact ? "gap-2 p-2.5" : "gap-3 p-3 sm:p-4"}`}>
            <div className="grid grid-cols-3 gap-1.5">
              {stats.map(([name, value]) => (
                <div key={name} className="rounded-md bg-[#f1e6db] p-2">
                  <div className="text-[.63rem] text-muted">{name}</div>
                  <div className="text-base font-semibold text-accent sm:text-xl">{value}</div>
                </div>
              ))}
            </div>
            <div className="grid gap-1.5 rounded-md border border-line p-2">
              <div className="text-xs font-semibold">{label}</div>
              {"bars" in preview ? (
                <div className={`flex items-end gap-1.5 border-b border-line ${compact ? "h-14" : "h-17 sm:h-24"}`}>
                  {preview.bars.map((height) => (
                    <span key={height} className={`flex-1 rounded-t-sm ${height} ${preview.barColor}`} />
                  ))}
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {preview.rows.map(([reference, subject, status]) => (
                    <li key={reference} className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1.5 text-[.65rem] sm:gap-2 sm:text-xs ${compact ? "py-1" : "py-1.5"}`}>
                      <span className="tabular-nums text-muted">{reference}</span>
                      <span className="truncate font-medium">{subject}</span>
                      <span className={`rounded px-1.5 py-0.5 font-medium ${preview.statusColor}`}>{status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="text-xs text-muted">{activity}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
