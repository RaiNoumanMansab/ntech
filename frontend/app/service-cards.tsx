import Chevron from "./chevron";

export const services = [
  ["〈/〉", "SaaS Solutions", "Build web applications, customer portals and e-commerce platforms around your business workflows."],
  ["✧", "AI Software Development", "Build AI-powered tools that help teams find information and handle complex tasks."],
  ["▯", "Mobile App Development", "Build mobile apps for customers and teams in the field."],
  ["▦", "CRM & GoHighLevel", "Set up sales pipelines and follow-ups in GoHighLevel, and connect your CRM with ERP and POS systems."],
  ["↗", "Digital Marketing & Design", "Design websites, landing pages and campaign assets that support your marketing goals."],
  ["◇", "API & Cloud Integration", "Connect your apps and sync data across business systems and cloud services."],
  ["◎", "AI Automation & Chatbots", "Automate routine tasks and use chatbots to answer common questions, capture leads and route enquiries."],
  ["▥", "Dashboards & reporting", "Give teams a clear view of their sales, stock levels and operational performance."],
] as const;

type Service = (typeof services)[number];

export function ServiceCards({ items, heading: Heading = "h3" }: { items: readonly Service[]; heading?: "h2" | "h3" }) {
  return (
    <div className="service-cards">
      {items.map(([symbol, title, description]) => (
        <article className="service-card" key={title}>
          <span className="service-card-icon" aria-hidden="true">{symbol === "↗" ? <Chevron direction="up-right" /> : symbol}</span>
          <Heading className="service-card-title">{title}</Heading>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}
