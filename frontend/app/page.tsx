import SiteHeader from "./site-header";
import Image from "next/image";
import Link from "next/link";
import HeroArt from "./hero-art";
import HeroHover from "./hero-hover";
import { caseStudies, certifications, clients, testimonials } from "./home-content";
import { industries } from "./industry-catalog";
import ProcessTimeline from "./process-timeline";
import { ServiceCards, services } from "./service-cards";
import TechShowcase from "./tech-showcase";

export default function Home() {
  return (
    <>
      <SiteHeader page="home" />
      <main>
        <section className="hero">
          <HeroHover />
          <div className="shell hero-frame hero-layout">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-raised">Software Engineering &amp; Automation</p>
              <h1>Software Built Around <em>Your Business.</em></h1>
              <p>Custom software, business systems and AI automation built around how your team works.</p>
              <div className="actions"><Link className="button primary" href="/contact">START A PROJECT</Link><a className="button secondary" href="#platforms">VIEW OUR WORK</a></div>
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
          <div><p className="eyebrow eyebrow-raised">About Us</p><h2 className="uppercase">Software that fits your business.</h2></div>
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
            <div className="center"><p className="eyebrow eyebrow-raised">Our Services</p><h2>What we can build for you</h2></div>
            <ServiceCards items={services.slice(0, 3)} />
            <div className="services-actions">
              <Link href="/services" className="button primary">Explore More Services</Link>
            </div>
          </div>
        </section>

        <section className="section tech-stack" id="tech-stack">
          <div className="shell">
            <p className="eyebrow eyebrow-raised">Tech stack</p>
            <h2 id="tech-stack-heading" className="uppercase">Modern tech stack</h2>
            <TechShowcase />
          </div>
        </section>

        <section className="section dark-band platforms" id="platforms">
          <div className="shell">
            <div className="center"><p className="eyebrow eyebrow-raised">Featured work</p><h2>{caseStudies.length ? "Projects we’ve delivered" : "Retail dashboard demo"}</h2>{caseStudies.length === 0 && <p className="section-copy">See how a retail team could track daily sales, monitor stock levels and check pending orders in one workspace.</p>}</div>
            {caseStudies.length > 0 ? (
              <div className="home-stories">
                {caseStudies.map(({ title, summary, href }) => (
                  <article key={href}><h3><a href={href}>{title}</a></h3><p>{summary}</p></article>
                ))}
              </div>
            ) : <figure className="product">
              <div className="product-top"><b>Soft Hill Workspace</b><span>Retail overview</span></div>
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
          <div className="center"><p className="eyebrow eyebrow-raised">Our process</p><h2 className="uppercase">How we <span className="process-heading-accent">work</span></h2></div>
          <ProcessTimeline />
        </section>

        <section className="section dark-band" id="industries">
          <div className="shell">
            <div className="center"><p className="eyebrow eyebrow-raised">Industries</p><h2>Sectors We Support</h2></div>
            <ul className="industry-preview">
              {industries.slice(0, 5).map(([icon, title]) => (
                <li className="industry-tile" key={title}>
                  <span className="icon" aria-hidden="true">{icon}</span>
                  <h3>{title}</h3>
                </li>
              ))}
              <li>
                <Link className="industry-tile industry-more" href="/industries">
                  <span className="icon" aria-hidden="true">+</span>
                  <span>View More<span className="sr-only"> Industries</span></span>
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section
          className="shell my-[clamp(22px,4vw,46px)] rounded-2xl border border-champagne/25 bg-night bg-[radial-gradient(circle,#efd3a53d_1px,transparent_1.5px),radial-gradient(ellipse_at_top,#664257,transparent_74%)] bg-size-[24px_24px,100%_100%] px-5 py-[clamp(24px,3.5vw,48px)] text-center text-on-dark"
          id="contact"
          aria-labelledby="contact-title"
        >
          <h2 className="text-(length:--font-section-title)" id="contact-title">
            Ready to <em className="text-champagne not-italic">start a project?</em>
          </h2>
          <p className="mx-auto mt-3 max-w-[55ch] leading-relaxed text-muted-on-dark">
            Tell us what you want to build, who will use it, and what you’d like it to achieve.
          </p>
          <div className="mx-auto mt-5 grid max-w-100 gap-2.5 min-[400px]:grid-cols-2">
            <Link className="button primary min-h-11 focus-visible:outline-champagne" href="/contact#project-form">
              Start a Project
            </Link>
            <Link className="button secondary min-h-11 border-champagne/60 focus-visible:outline-champagne" href="/contact">
              Contact Us
            </Link>
          </div>
        </section>
      </main>
      <footer><div className="shell footer-layout"><nav aria-label="Footer navigation"><a href="#about">About</a><a href="#services">Solutions</a><Link href="/contact">Contact</Link></nav><a href="#top">Back to top ↑</a></div></footer>
    </>
  );
}
