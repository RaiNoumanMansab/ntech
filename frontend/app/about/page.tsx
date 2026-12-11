import { pageMetadata } from "../seo";
import Chevron from "../chevron";
import ContactForm from "../contact/contact-form";
import SiteHeader from "../site-header";
import TechShowcase from "../tech-showcase";
import AboutProfiles from "./about-profiles";

export const metadata = pageMetadata("/about", "About Us", "Meet the team at Soft Hill Technology.");

export default function AboutPage() {
  return (
    <>
      <SiteHeader page="about" />
      <main>
        <header className="shell relative isolate mt-4 grid min-h-[clamp(19rem,33vw,29rem)] place-items-center overflow-hidden rounded-3xl border border-[#79586c] bg-night px-5 py-12 text-center text-on-dark sm:mt-6">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 aspect-square w-[max(140%,42rem)] -translate-1/2 rounded-full bg-[conic-gradient(from_35deg,#19121d_8%,#744755_23%,#ac774f_30%,#362337_39%,#19121d_56%,#53304a_76%,#19121d_94%)] opacity-80 blur-2xl motion-safe:animate-[spin_36s_linear_infinite]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#19121d_6%,#19121dcc_43%,transparent_82%)]" />
          </div>
          <div className="grid justify-items-center gap-4">
            <h1 className="text-[clamp(2.7rem,7vw,5rem)] leading-none tracking-tight whitespace-nowrap">About <em className="inline text-champagne not-italic">Us</em></h1>
            <p className="max-w-[53ch] leading-relaxed text-muted-on-dark">Soft Hill Technology builds custom software, integrations and AI automation around how your team works.</p>
            <a href="#team" className="button mt-1 gap-2">Meet the Team <Chevron /></a>
          </div>
        </header>

        <section className="tech-stack shell my-10 rounded-3xl border border-line px-5 pt-7 pb-8 sm:my-14" aria-labelledby="about-tools">
          <h2 id="about-tools" className="text-(length:--font-section-title)">Development Tools</h2>
          <TechShowcase />
        </section>

        <section id="team" className="scroll-mt-6 border-y border-champagne/20 bg-night bg-[radial-gradient(ellipse_at_50%_0%,#503247,transparent_76%)] py-5 text-on-dark sm:py-7" aria-labelledby="team-heading">
          <div className="px-3 sm:px-5">
            <h2 id="team-heading" className="text-center text-(length:--font-section-title)">Meet Our <em className="text-champagne not-italic">Team.</em></h2>
            <AboutProfiles />
          </div>
        </section>
        <section id="about-contact" className="shell mb-10 grid scroll-mt-6 gap-6 rounded-3xl border border-line bg-[radial-gradient(ellipse_at_bottom_left,#edd4ae,transparent_67%),linear-gradient(130deg,#eee0e5,#faf6ef)] p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10" aria-labelledby="about-contact-title">
          <div>
            <h2 id="about-contact-title" className="text-(length:--font-section-title) leading-tight">Let’s Talk About <em className="text-accent not-italic">Your Project.</em></h2>
            <p className="mt-3 max-w-[38ch] leading-relaxed text-muted">Tell us what you want to build, who will use it and what you want it to achieve.</p>
          </div>
          <div className="min-w-0 rounded-2xl bg-surface p-4 sm:p-6"><ContactForm /></div>
        </section>
      </main>
    </>
  );
}
