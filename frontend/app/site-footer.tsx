import { Suspense } from "react";
import PageSkeleton from "./page-skeleton";
import Image from "next/image";
import Link from "next/link";
import { siFacebook, siInstagram, siWhatsapp, siX } from "simple-icons";
import Chevron from "./chevron";
import { industryAnchor } from "./industry-catalog";
import { getSiteContent } from "./site-content";

const footerGroups = [
  {
    title: "Company",
    links: [
      { text: "About Us", href: "/about" },
      { text: "Projects", href: "/projects" },
      { text: "Blogs", href: "/blogs" },
      { text: "FAQs", href: "/#faq" },
      { text: "Contact Us", href: "/contact" },
    ],
  },
  { title: "Services" },
  {
    title: "Industries",
    links: ["Health Care", "Construction ERP", "Inventory Management System", "Print Management"]
      .map((title) => ({ text: title, href: `/industries#${industryAnchor(title)}` })),
  },
];

const socialIconClass = "button button-translucent size-8 min-h-0 p-0";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-champagne/30 bg-night bg-[radial-gradient(ellipse_at_12%_0%,#4a3046,transparent_52%),linear-gradient(140deg,#251a29,#17101c)] text-muted-on-dark [&_a:focus-visible]:outline-champagne">
      <div className="shell grid grid-cols-2 gap-x-4 gap-y-5 py-6 sm:gap-x-7 sm:py-8 min-[820px]:grid-cols-3 min-[1120px]:grid-cols-[1.15fr_.7fr_1fr_1fr_1fr]">
        <div className="col-span-full grid content-start justify-items-start gap-3 min-[820px]:col-span-1">
          <Link href="/" aria-label="Soft Hill Technology home" className="site-logo rounded-lg border border-champagne/60 bg-surface">
            <Image src="/Soft%20Hill%20Technology%20Logo.png" alt="Soft Hill Technology" width={240} height={80} />
          </Link>
          <p className="max-w-[28ch] text-sm leading-relaxed">Custom software and AI automation for everyday business workflows.</p>
          <Suspense fallback={<PageSkeleton layout="footer" />}><FooterContact /></Suspense>
        </div>
        {footerGroups.map(({ title, links }) => (
          <nav key={title} className="grid content-start gap-3" aria-label={`Footer ${title}`}>
            <h2 className="text-base font-semibold tracking-normal text-champagne">{title}</h2>
            {links ? <FooterLinks links={links} /> : (
              <Suspense fallback={<PageSkeleton layout="footer" />}><FooterServices /></Suspense>
            )}
          </nav>
        ))}
        <div className="min-w-0">
          <h2 className="text-base font-semibold tracking-normal text-champagne">Stay Updated</h2>
          <p className="mt-3 text-sm leading-relaxed">Read our latest articles on software, automation and product design.</p>
          <Link className="button mt-3 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5" href="/blogs#latest-articles">Read the Blog <Chevron /></Link>
        </div>
      </div>
      <div className="bg-linear-to-b from-[#201524] to-[#120d17]">
        <div className="shell flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2 text-sm">
          <span>© Soft Hill Technology</span>
          <a className="inline-grid size-9 place-items-center rounded-lg border border-champagne/25 text-champagne hover:border-champagne hover:bg-champagne/10" href="#top" aria-label="Back to top">
            <Chevron direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}

async function FooterServices() {
  const services = await getSiteContent("services");
  return <FooterLinks links={(services || []).slice(0, 4).map(({ title, slug }) => ({ text: title, href: `/services/${slug}` }))} />;
}

function FooterLinks({ links }: { links: { text: string; href: string }[] }) {
  return <ul className="grid gap-2 leading-relaxed">
    {links.map(({ text, href }) => <li key={href}><Link className="hover:text-champagne motion-safe:transition-colors" href={href}>{text}</Link></li>)}
  </ul>;
}

async function FooterContact() {
  const contact = await getSiteContent("contact");
  const { email, phone, address, whatsapp, facebook, instagram, x: xUrl } = contact || {};
  const socialLinks = [
    { icon: siFacebook, label: "Facebook", url: facebook },
    { icon: siInstagram, label: "Instagram", url: instagram },
    { icon: siWhatsapp, label: "WhatsApp", url: whatsapp && /^[1-9]\d{6,14}$/.test(whatsapp) ? `https://wa.me/${whatsapp}` : undefined },
  ].filter(({ url }) => url?.startsWith("https://"));
  const xIcon = <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={siX.path} /></svg>;
  const mailIcon = (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );

  return (
    <>
    <ul className="flex flex-wrap gap-2" aria-label="Social media and email">
      {socialLinks.map(({ icon, label, url }) => (
        <li key={label}>
          <a className={socialIconClass} href={url} aria-label={label}>
            <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={icon.path} /></svg>
          </a>
        </li>
      ))}
      <li>
        {xUrl?.startsWith("https://") ? (
          <a className={socialIconClass} href={xUrl} aria-label="X (Twitter)">{xIcon}</a>
        ) : (
          <span className={`${socialIconClass} cursor-default`} role="img" aria-label="X (Twitter)">{xIcon}</span>
        )}
      </li>
      <li>
        {email ? (
          <a className={socialIconClass} href={`mailto:${email}`} aria-label="Email Soft Hill Technology">{mailIcon}</a>
        ) : (
          <span className={`${socialIconClass} cursor-default`} role="img" aria-label="Email">{mailIcon}</span>
        )}
      </li>
    </ul>
    <address className="grid gap-2 text-sm leading-relaxed not-italic [&_a:hover]:text-champagne">
      {email && <a className="wrap-anywhere" href={`mailto:${email}`}>{email}</a>}
      {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}
      {address && <p>{address}</p>}
    </address>
    </>
  );
}
