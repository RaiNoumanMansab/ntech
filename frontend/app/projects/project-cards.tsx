import Link from "next/link";
import CardAction from "../card-action";
import ProjectPreview from "./project-preview";
import type { ProjectSummary } from "./published-projects";

export default function ProjectCards({ projects }: { projects: readonly ProjectSummary[] }) {
  return (
    <ul className="grid gap-4 min-[950px]:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug} className="min-w-0 min-[950px]:row-span-2 min-[950px]:grid min-[950px]:grid-rows-subgrid">
          <Link
            href={`/projects/${project.slug}`}
            className="group grid h-full min-w-0 grid-rows-[auto_1fr] overflow-hidden rounded-2xl border border-line bg-surface hover:border-[#bc9179] min-[620px]:max-[949px]:grid-cols-[1fr_1fr] min-[620px]:max-[949px]:grid-rows-1 min-[950px]:row-span-2 min-[950px]:grid-rows-subgrid min-[950px]:gap-y-0"
          >
            <ProjectPreview project={project} compact />
            <div className="flex min-w-0 flex-col gap-2.5 border-t border-line px-5 py-4 min-[620px]:max-[949px]:border-t-0 min-[620px]:max-[949px]:border-l">
              <span className="flex items-center gap-2 text-xs font-bold tracking-widest text-accent uppercase">
                <span className="h-px w-5 bg-[#b78962]" aria-hidden="true" />
                {project.is_reference ? "Reference · " : ""}{project.category}
              </span>
              <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] leading-tight tracking-tight text-ink">{project.title}</h3>
              <p className="max-w-[45ch] leading-relaxed text-muted">{project.summary}</p>
              <CardAction label="Explore Project" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
