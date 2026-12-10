import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { siInstagram } from "simple-icons";
import Chevron from "../chevron";
import ContactForm from "../contact/contact-form";
import { getSiteContent } from "../site-content";
import SiteHeader from "../site-header";
import TechShowcase from "../tech-showcase";
import TeamReveal from "./team-reveal";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the team at Soft Hill Technology.",
};

const teamGrid = "mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4";
const teamCard = "flex min-w-0 flex-col items-center overflow-hidden rounded-3xl border border-line bg-surface text-center";
const portrait = "relative -mt-12 grid size-24 shrink-0 place-items-center overflow-hidden rounded-full border-4 border-surface sm:-mt-14 sm:size-28";
const teamBanner = "h-17 w-full sm:h-18";
const badgeShades = [
  "bg-linear-to-r from-[#64385d] to-[#97385f] text-white",
  "bg-linear-to-r from-[#394965] to-[#464075] text-white",
  "bg-linear-to-r from-[#466057] to-[#255d62] text-white",
];
const socialIcon = "grid size-10 place-items-center rounded-lg border transition-colors focus-visible:outline-2";

function TeamSkeleton() {
  return <div className={teamGrid} role="status">
    <span className="sr-only">Loading team profiles</span>
    {[0, 1].map((item) => <div key={item} aria-hidden="true" className={`${teamCard} motion-safe:animate-pulse`}>
      <div className={`${teamBanner} bg-line`} />
      <div className={`${portrait} bg-paper`} />
      <div className="grid justify-items-center gap-2.5 p-4">
        <div className="h-5 w-36 rounded bg-line" />
        <div className="h-4 w-24 rounded bg-line" />
        <div className="mt-2 h-9 w-24 max-w-full rounded-lg bg-line" />
      </div>
    </div>)}
  </div>;
}

async function TeamProfiles() {
  const members = await getSiteContent("team");
  if (!members) return <p className="mt-4 text-center text-muted-on-dark">Team profiles are temporarily unavailable.</p>;
  if (!members.length) return null;
  return (
    <TeamReveal className={teamGrid}>
      {members.map(({ slug, title, role, bio, photo, linkedin, email, instagram }, index) => (
        <li key={slug} className={`${teamCard} group transition-colors hover:border-[#b99075] focus-within:border-[#b99075]`}>
          <div className={`${teamBanner} border-b border-champagne/40 bg-[repeating-linear-gradient(135deg,transparent_0_18px,#fff7ea65_19px,transparent_20px_36px),linear-gradient(110deg,#f3e4d0,#e4c4a0,#eddbcf)]`} aria-hidden="true" />
          <div className={`${portrait} bg-linear-to-br from-accent to-night text-2xl font-semibold text-champagne`} aria-hidden="true">
            {photo ? <Image src={photo} alt="" fill sizes="(min-width: 640px) 112px, 96px" unoptimized={photo.startsWith("/api/")} className="object-cover object-[center_38%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110" /> :
              title.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
          </div>
          <div className="flex w-full min-w-0 flex-1 flex-col items-center px-5 pt-2 pb-4">
            <h3 className="wrap-anywhere text-[clamp(1.25rem,2.2vw,1.65rem)] leading-tight tracking-tight text-ink">{title}</h3>
            <p className={`mt-2 rounded-full px-3 py-1 text-sm font-semibold ${badgeShades[index % badgeShades.length]}`}>{role || "Team member"}</p>
            {bio && <p className="mt-3 max-w-[40ch] wrap-anywhere text-sm leading-relaxed whitespace-pre-line text-muted">{bio}</p>}
            <div className="mt-auto flex flex-wrap justify-center gap-2 pt-3">
              {email && (
                <a href={`mailto:${email}`} className={`${socialIcon} border-[#e5cea9] bg-linear-to-br from-[#fff5df] to-[#f0dbc3] text-[#74462f] hover:border-[#b18458]`} aria-label={`Email ${title}`} title="Email">
                  <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
                  </svg>
                </a>
              )}
              {instagram && (
                <a href={instagram} className={`${socialIcon} border-[#e7c8d9] bg-linear-to-br from-[#fce7e9] to-[#eee1fc] text-[#86204f] hover:border-[#b27499]`} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on Instagram (opens in a new tab)`} title="Instagram">
                  <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24"><path fill="currentColor" d={siInstagram.path} /></svg>
                </a>
              )}
              <a href={linkedin} className={`${socialIcon} border-[#c8d8ec] bg-linear-to-br from-[#eef6ff] to-[#dbeafa] text-[#075586] hover:border-[#759fbd]`} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on LinkedIn (opens in a new tab)`} title="LinkedIn">
                <span aria-hidden="true" className="rounded-[3px] bg-[#0a66c2] px-[3px] py-px text-[.78rem] leading-tight font-bold text-white">in</span>
              </a>
            </div>
          </div>
        </li>
      ))}
    </TeamReveal>
  );
}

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
            <Suspense fallback={<TeamSkeleton />}><TeamProfiles /></Suspense>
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
