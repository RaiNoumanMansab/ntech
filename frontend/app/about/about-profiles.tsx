"use client";

import Image from "next/image";
import { siInstagram } from "simple-icons";
import type { AboutProfile } from "../site-content";
import { useApiData } from "../use-api-data";
import TeamReveal from "./team-reveal";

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

function AboutProfilesSkeleton() {
  return (
    <div className={teamGrid} role="status">
      <span className="sr-only">Loading about profiles</span>
      {[0, 1].map((item) => (
        <div key={item} aria-hidden="true" className={`${teamCard} motion-safe:animate-pulse`}>
          <div className={`${teamBanner} bg-line`} />
          <div className={`${portrait} bg-paper`} />
          <div className="grid justify-items-center gap-2.5 p-4">
            <div className="h-5 w-36 rounded bg-line" />
            <div className="h-4 w-24 rounded bg-line" />
            <div className="mt-2 h-9 w-24 max-w-full rounded-lg bg-line" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AboutProfiles() {
  const members = useApiData<AboutProfile[]>("/api/about");

  if (members === undefined) return <AboutProfilesSkeleton />;
  if (!Array.isArray(members)) return <p className="mt-4 text-center text-muted-on-dark">About profiles are temporarily unavailable.</p>;
  if (!members.length) return null;

  return (
    <TeamReveal className={teamGrid}>
      {members.map(({ slug, title, role, bio, photo, linkedin, email, instagram }, index) => (
        <li key={slug} className={`${teamCard} group transition-colors hover:border-[#b99075] focus-within:border-[#b99075]`}>
          <div className={`${teamBanner} border-b border-champagne/40 bg-[repeating-linear-gradient(135deg,transparent_0_18px,#fff7ea65_19px,transparent_20px_36px),linear-gradient(110deg,#f3e4d0,#e4c4a0,#eddbcf)]`} aria-hidden="true" />
          <div className={`${portrait} bg-linear-to-br from-accent to-night text-2xl font-semibold text-champagne`} aria-hidden="true">
            {photo ? (
              <Image
                src={photo}
                alt=""
                fill
                sizes="(min-width: 640px) 112px, 96px"
                unoptimized={photo.startsWith("/api/")}
                className="object-cover object-[center_38%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110"
              />
            ) : (
              title.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()
            )}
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
                <span aria-hidden="true" className="rounded-[3px] bg-[#0a66c2] px-0.75 py-px text-[.78rem] leading-tight font-bold text-white">in</span>
              </a>
            </div>
          </div>
        </li>
      ))}
    </TeamReveal>
  );
}
