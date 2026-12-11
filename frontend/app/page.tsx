import { Suspense } from "react";
import PageSkeleton from "./page-skeleton";
import SiteHeader from "./site-header";
import Image from "next/image";
import Link from "next/link";
import Chevron from "./chevron";
import FaqSection from "./faq-section";
import HeroArt from "./hero-art";
import HeroHover from "./hero-hover";
import { certifications, clients, testimonials } from "./home-content";
import { industries } from "./industry-catalog";
import ProcessTimeline from "./process-timeline";
import ProjectCta from "./project-cta";
import ProjectPreview from "./projects/project-preview";
import { listPublishedProjects } from "./projects/published-projects";
import { ServiceCards } from "./service-cards";
import { homeTitle, pageMetadata, siteDescription } from "./seo";
import { getSiteContent } from "./site-content";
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
            <Suspense fallback={<PageSkeleton layout="home" />}>
              <HomeServices />
            </Suspense>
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

        <section className="section dark-band" id="platforms" aria-labelledby="featured-work-heading">
          <div className="mx-auto w-[calc(100%-2rem)] max-w-360 sm:w-[calc(100%-5rem)]">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-8">
              <div>
                <p className="eyebrow eyebrow-raised">Featured work</p>
                <h2 id="featured-work-heading" className="mt-2 text-(length:--font-section-title)">Recent Projects</h2>
              </div>
              <Link className="button gap-2" href="/projects">Explore Projects <Chevron /></Link>
            </div>
            <Suspense fallback={<PageSkeleton layout="featured" />}>
              <FeaturedProjects />
            </Suspense>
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

async function HomeServices() {
  const services = await getSiteContent("services");
  return <ServiceCards items={services?.slice(0, 3) || []} />;
}

async function FeaturedProjects() {
  const projects = (await listPublishedProjects()).slice(0, 3);
  if (!projects.length) return null;

  return (
    <ul className="grid gap-4 min-[680px]:grid-cols-2 min-[950px]:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug} className="min-w-0">
          <Link href={`/projects/${project.slug}`} className="group grid h-full grid-rows-[auto_1fr] gap-3 overflow-hidden rounded-2xl border border-line bg-surface bg-[radial-gradient(ellipse_at_top_right,#f2dfcb80,transparent_68%)] p-5 text-ink transition-colors hover:border-[#bc9179]">
            <div className="aspect-[8/3] overflow-hidden rounded-lg bg-champagne/25 [&>div]:h-full [&>div]:min-h-0 [&_img]:object-center motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105">
              <ProjectPreview project={project} imageSizes="(min-width: 1520px) 430px, (min-width: 950px) 33vw, (min-width: 680px) 50vw, 100vw" />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">{project.is_reference ? "Reference · " : ""}{project.category}</p>
                <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.65rem)] leading-tight tracking-tight">{project.title}</h3>
                <p className="mt-1.5 max-w-[50ch] text-sm leading-relaxed text-muted">{project.summary}</p>
              </div>
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-accent transition-colors group-hover:bg-champagne">
                <Chevron />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
