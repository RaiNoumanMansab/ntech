type Layout = "home" | "services" | "blogs" | "contact" | "projects" | "featured" | "detail" | "footer";

const grids = {
  home: "service-cards",
  services: "grid gap-3.5 min-[560px]:grid-cols-2 min-[1100px]:grid-cols-4",
  blogs: "grid gap-5 sm:grid-cols-2",
  contact: "contact-details",
  projects: "shell grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-3",
  featured: "mx-auto grid max-w-5xl gap-4 md:grid-cols-2",
};

export default function PageSkeleton({ layout }: { layout: Layout }) {
  const count = layout === "services" || layout === "contact" || layout === "footer" ? 4 : layout === "featured" || layout === "blogs" ? 2 : 3;
  const compact = layout === "footer" || layout === "detail";
  const icon = layout === "home" || layout === "services" || layout === "contact";
  const darkCard = layout === "home" || layout === "featured";

  return (
    <div className={layout === "contact" ? "col-span-full" : undefined} role="status" data-loading-skeleton={layout}>
      <span className="sr-only">Loading content</span>
      <div aria-hidden="true" className={`motion-safe:animate-pulse ${compact ? (layout === "detail" ? "shell grid gap-3 py-12" : "grid gap-3") : grids[layout]}`}>
        {Array.from({ length: count }, (_, index) => compact ? (
          <div key={index} className={`h-3 rounded-full ${layout === "footer" ? "w-4/5 max-w-28 bg-on-dark/15" : "w-4/5 max-w-lg bg-line"}`} />
        ) : layout === "blogs" ? (
          <div key={index} className="grid min-w-0 gap-2.5 rounded-2xl border border-[#ece5dc] bg-white p-4 sm:p-5">
            <div className="h-36 rounded-xl bg-line sm:h-40" />
            <div className="mt-1 h-4 w-4/5 rounded bg-line" />
            <div className="h-3 w-1/3 rounded bg-accent/20" />
            <div className="mt-1 h-3 w-full rounded bg-line" />
          </div>
        ) : (
          <div key={index} className={`min-w-0 gap-3.5 rounded-2xl p-3 ${layout === "featured" ? "grid grid-cols-[120px_1fr] items-center sm:grid-cols-[160px_1fr]" : "grid"} ${darkCard ? (layout === "featured" ? "bg-on-dark/5" : "border border-champagne/20 bg-on-dark/5") : "border border-line bg-surface"}`}>
            <div className={icon ? "size-9 rounded-lg bg-accent/20" : `${layout === "featured" ? "h-28 sm:h-33" : "aspect-8/3"} rounded-xl ${darkCard ? "bg-champagne/15" : "bg-line"}`} />
            <div className="grid gap-2">
              <div className={`h-4 w-3/5 rounded ${darkCard ? "bg-on-dark/20" : "bg-line"}`} />
              {layout !== "contact" && <div className={`h-3 w-4/5 rounded ${darkCard ? "bg-on-dark/15" : "bg-line"}`} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
