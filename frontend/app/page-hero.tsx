import type { ReactNode } from "react";

export default function PageHero({ label, children, description, action }: {
  label: string;
  children: ReactNode;
  description: string;
  action?: { href: string; label: string };
}) {
  return (
    <header className="page-hero">
      <div className="shell hero-frame page-hero-copy">
        <p className="eyebrow eyebrow-raised">{label}</p>
        <h1>{children}</h1>
        <p className="page-hero-description">{description}</p>
        {action && <a className="button primary" href={action.href}>{action.label}</a>}
      </div>
    </header>
  );
}
