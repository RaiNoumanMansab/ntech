import Chevron from "./chevron";

type Service = { symbol: string; title: string; summary: string };

export function ServiceCards({ items, heading: Heading = "h3" }: { items: readonly Service[]; heading?: "h2" | "h3" }) {
  return (
    <div className="service-cards">
      {items.map(({ symbol, title, summary }) => (
        <article className="service-card" key={title}>
          <span className="service-card-icon" aria-hidden="true">{symbol === "↗" ? <Chevron direction="up-right" /> : symbol}</span>
          <Heading className="service-card-title">{title}</Heading>
          <p>{summary}</p>
        </article>
      ))}
    </div>
  );
}
