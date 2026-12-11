import SiteHeader from "./site-header";
import Image from "next/image";
import Link from "next/link";
import Chevron from "./chevron";
import FaqSection from "./faq-section";
import HeroArt from "./hero-art";
import HeroHover from "./hero-hover";
import { FeaturedProjects, HomeServices } from "./home-dynamic";
import { certifications, clients, testimonials } from "./home-content";
import { industries } from "./industry-catalog";
import ProcessTimeline from "./process-timeline";
import ProjectCta from "./project-cta";
import { homeTitle, pageMetadata, siteDescription } from "./seo";
import TechShowcase from "./tech-showcase";

export const metadata = { ...pageMetadata("/", homeTitle, siteDescription), title: { absolute: homeTitle } };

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
              <div className="actions">
                <Link className="button" href="/contact">START A PROJECT</Link>
                <Link className="button button-translucent" href="/projects">
                  VIEW OUR WORK
                </Link>
              </div>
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
          <Link className="button mt-5" href="/about">Meet Our Team <Chevron /></Link>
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
            <HomeServices />
            <div className="mt-6 flex justify-center">
              <Link href="/services" className="button">Explore More Services</Link>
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

        <section className="section dark-band relative isolate overflow-hidden py-8 sm:py-10" id="platforms" aria-label="Featured work">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#efd3a508_1px,transparent_1px),linear-gradient(to_bottom,#efd3a508_1px,transparent_1px)] bg-size-[44px_44px] mask-[radial-gradient(ellipse_75%_65%_at_50%_40%,#000,transparent)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-1/4 -z-10 size-72 rounded-full bg-[#8f5568]/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 left-1/5 -z-10 size-64 rounded-full bg-[#b88255]/14 blur-3xl" />
          <div className="shell">
            <div className="center mb-6">
              <p className="eyebrow eyebrow-raised">Featured work</p>
            </div>
            <FeaturedProjects />
            <div className="mt-6 flex justify-center">
              <Link className="button gap-2" href="/projects">Explore Projects <Chevron /></Link>
            </div>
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
                <Link className="button industry-tile w-full" href="/industries">
                  <span className="text-xl leading-none" aria-hidden="true">+</span>
                  <span>View More<span className="sr-only"> Industries</span></span>
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <FaqSection />
        <ProjectCta />
      </main>
    </>
  );
}
