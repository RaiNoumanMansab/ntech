type Layout = "home" | "services" | "blogs" | "contact" | "projects" | "featured" | "detail" | "footer";

const grids = {
  home: "service-cards",
  services: "grid gap-3.5 min-[560px]:grid-cols-2 min-[1100px]:grid-cols-4",
  blogs: "grid gap-3.5 min-[650px]:grid-cols-2",
  contact: "contact-details",
  projects: "shell grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-3",
  featured: "grid gap-4 min-[680px]:grid-cols-2 min-[950px]:grid-cols-3",
};

export default function PageSkeleton({ layout }: { layout: Layout }) {
  const count = layout === "services" || layout === "contact" || layout === "footer" ? 4 : 3;
  const compact = layout === "footer" || layout === "detail";
  const icon = layout === "home" || layout === "services" || layout === "contact";

  return (
    <div className={layout === "contact" ? "col-span-full" : undefined} role="status" data-loading-skeleton={layout}>
      <span className="sr-only">Loading content</span>
      <div aria-hidden="true" className={`motion-safe:animate-pulse ${compact ? (layout === "detail" ? "shell grid gap-3 py-12" : "grid gap-3") : grids[layout]}`}>
        {Array.from({ length: count }, (_, index) => compact ? (
          <div key={index} className={`h-3 rounded-full ${layout === "footer" ? "w-4/5 max-w-28 bg-on-dark/15" : "w-4/5 max-w-lg bg-line"}`} />
        ) : (
          <div key={index} className={`grid min-w-0 gap-3 rounded-2xl border p-5 ${layout === "home" ? "border-on-dark/15 bg-on-dark/5" : "border-line bg-surface"} ${layout === "featured" ? "bg-[radial-gradient(ellipse_at_top_right,#f2dfcb80,transparent_68%)]" : ""}`}>
            <div className={icon ? "size-9 rounded-lg bg-accent/20" : "aspect-[8/3] rounded-lg bg-accent/15"} />
            <div className={`h-4 w-3/5 rounded ${layout === "home" ? "bg-on-dark/20" : "bg-line"}`} />
            {layout !== "contact" && <div className={`h-3 w-4/5 rounded ${layout === "home" ? "bg-on-dark/15" : "bg-line"}`} />}
          </div>
        ))}
      </div>
    </div>
  );
}
