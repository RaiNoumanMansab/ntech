import Image from "next/image";
import Link from "next/link";
import HeroArt from "./hero-art";
import HeroHover from "./hero-hover";
import { caseStudies, certifications, clients, testimonials } from "./home-content";
import { ServiceCards, services } from "./service-cards";
import TechShowcase from "./tech-showcase";

const industries = [
  ["▤", "Retail & e-commerce", "Sales, inventory and fulfilment"],
  ["◇", "Logistics & distribution", "Stock movements and dispatch"],
  ["◫", "Professional services", "Bookings and customer portals"],
  ["◎", "Education & training", "Course delivery and enrolment"],
];

const steps = [
  ["Discover", "Define the problem, users and business requirements."],
  ["Design", "Review workflows and prototypes before development."],
  ["Build", "Develop in stages so your team can review progress."],
  ["Test", "Validate core workflows, performance and reliability."],
  ["Launch", "Roll out the software and support your team through the transition."],
];

export default function Home() {
  const email = process.env.NTECH_CONTACT_EMAIL;

  return (
    <>
      <header className="site-header" id="top">
        <div className="shell navigation">
          <a className="site-logo" href="#top" aria-label="Soft Hill Technology home">
            <Image src="/Soft%20Hill%20Technology%20Logo.png" alt="Soft Hill Technology" width={240} height={80} loading="eager" />
          </a>
          <nav aria-label="Main navigation"><a href="#top" aria-current="page">Home</a></nav>
          <a className="button primary" href="#contact">Start a project</a>
        </div>
      </header>
      <main>
        <section className="hero">
          <HeroHover />
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-raised">Software engineering & automation</p>
              <h1>Software built around <em>your business.</em></h1>
              <p>Custom software, business systems and AI automation built around how your team works.</p>
              <div className="actions"><a className="button primary" href="#contact">Start a project</a><a className="button secondary" href="#platforms">View our work</a></div>
            </div>
            <HeroArt />
          </div>
        </section>

        {clients.length > 0 && (
          <section className="section shell center" id="clients">
            <p className="eyebrow eyebrow-raised">Our clients</p>
            <h2>Teams we’ve worked with</h2>
            <ul className="home-credentials">
              {clients.map(({ name, logo }) => (
                <li key={name}>
                  {logo && <Image src={logo} alt="" width={112} height={44} />}
                  {name}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="section shell intro" id="about">
          <div><p className="eyebrow eyebrow-raised">About Us</p><h2>Software that fits your business.</h2></div>
          <p>We design and develop the tools businesses use to serve customers and run daily operations. From an online store to an integrated back office, we start by understanding how your team works and where software can help.</p>
        </section>

        {certifications.length > 0 && (
          <section className="section shell center" id="certifications">
            <p className="eyebrow eyebrow-raised">Credentials</p>
            <h2>Certifications and affiliations</h2>
            <ul className="home-credentials">
              {certifications.map(({ name, issuer }) => <li key={name}><strong>{name}</strong><span>{issuer}</span></li>)}
            </ul>
          </section>
        )}

        <section className="section dark-section" id="services">
          <div className="shell">
            <div className="center"><p className="eyebrow eyebrow-raised">Our solutions</p><h2>What we can build for you</h2></div>
            <ServiceCards items={services.slice(0, 3)} />
            <div className="services-actions">
              <Link href="/services" className="button primary">Explore More Services <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="section shell" id="industries">
          <div className="center"><p className="eyebrow eyebrow-raised">Industries</p><h2>Different teams. Different workflows.</h2></div>
          <div className="industry-grid">
            {industries.map(([icon, title, description]) => <article className="industry" key={title}><span className="icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <section className="section tech-stack" id="tech-stack">
          <div className="shell">
            <p className="eyebrow eyebrow-raised">Tech stack</p>
            <h2 id="tech-stack-heading">Modern tech stack</h2>
            <TechShowcase />
          </div>
        </section>

        <section className="section platforms" id="platforms">
          <div className="shell">
            <div className="center"><p className="eyebrow eyebrow-raised">Featured work</p><h2>{caseStudies.length ? "Projects we’ve delivered" : "Retail dashboard demo"}</h2>{caseStudies.length === 0 && <p className="section-copy">See how a retail team could track daily sales, monitor stock levels and check pending orders in one workspace.</p>}</div>
            {caseStudies.length > 0 ? (
              <div className="home-stories">
                {caseStudies.map(({ title, summary, href }) => (
                  <article key={href}><h3><a href={href}>{title}</a></h3><p>{summary}</p></article>
                ))}
              </div>
            ) : <figure className="product">
              <div className="product-top"><b>NTech Workspace</b><span>Retail overview</span></div>
              <div className="product-stats"><div>Orders today<strong>48</strong></div><div>Items in stock<strong>1,284</strong></div><div>Pending orders<strong>12</strong></div></div>
              <div className="product-row"><span>Inventory alerts</span><span>3 items below reorder level</span></div>
              <div className="product-row"><span>Dispatch queue</span><span>8 orders ready to ship</span></div>
              <figcaption>Illustrative dashboard with sample data</figcaption>
            </figure>}
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="section dark-section" id="testimonials">
            <div className="shell">
              <div className="center"><p className="eyebrow eyebrow-raised">Testimonials</p><h2>What clients say</h2></div>
              <div className="home-stories">
                {testimonials.map(({ quote, name, company }) => (
                  <figure key={`${name}-${company}`}><blockquote>{quote}</blockquote><figcaption>{name} · {company}</figcaption></figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section shell" id="process">
          <div className="center"><p className="eyebrow eyebrow-raised">Our process</p><h2>How we work</h2></div>
          <ol className="steps">{steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </section>

        <section className="shell contact" id="contact">
          <div><h2>Let’s talk about your project.</h2><p>Tell us what you want to build and who will use it.</p></div>
          {email && <a className="button contact-button" href={`mailto:${email}?subject=NTech%20project%20enquiry`}>Email NTech</a>}
        </section>
      </main>
      <footer><div className="shell footer-layout"><nav aria-label="Footer navigation"><a href="#about">About</a><a href="#services">Solutions</a><a href="#contact">Contact</a></nav><a href="#top">Back to top ↑</a></div></footer>
    </>
  );
}
