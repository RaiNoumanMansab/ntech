import Image from "next/image";
import Link from "next/link";
import { siWhatsapp } from "simple-icons";
import Chevron from "./chevron";
import { industryAnchor } from "./industry-catalog";
import { serviceCatalog } from "./services/service-details";

const footerGroups = [
  {
    title: "Company",
    links: [
      { text: "About Us", href: "/#about" },
      { text: "Projects", href: "/projects" },
      { text: "Blogs", href: "/blogs" },
      { text: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: serviceCatalog.slice(0, 4).map(({ title, slug }) => ({ text: title, href: `/services/${slug}` })),
  },
  {
    title: "Industries",
    links: ["Health Care", "Construction ERP", "Inventory Management System", "Print Management"]
      .map((title) => ({ text: title, href: `/industries#${industryAnchor(title)}` })),
  },
];

export default function SiteFooter() {
  const email = process.env.NTECH_CONTACT_EMAIL?.trim();
  const phone = process.env.SOFT_HILL_CONTACT_PHONE?.trim();
  const address = process.env.SOFT_HILL_CONTACT_ADDRESS?.trim();
  const whatsapp = process.env.SOFT_HILL_WHATSAPP_NUMBER?.trim().replace(/[\s()+-]/g, "");

  return (
    <footer className="mt-auto border-t border-champagne/30 bg-night bg-[radial-gradient(ellipse_at_12%_0%,#4a3046,transparent_52%),linear-gradient(140deg,#251a29,#17101c)] text-muted-on-dark [&_a:focus-visible]:outline-champagne">
      <div className="shell grid grid-cols-2 gap-x-4 gap-y-6 py-7 sm:gap-x-7 sm:py-10 min-[820px]:grid-cols-3 min-[1120px]:grid-cols-[1.15fr_.7fr_1fr_1fr_1fr]">
        <div className="col-span-full grid content-start justify-items-start gap-3 min-[820px]:col-span-1">
          <Link href="/" aria-label="Soft Hill Technology home" className="site-logo rounded-lg border border-champagne/60 bg-surface">
            <Image src="/Soft%20Hill%20Technology%20Logo.png" alt="Soft Hill Technology" width={240} height={80} />
          </Link>
          <address className="grid gap-2 text-sm leading-relaxed not-italic [&_a:hover]:text-champagne">
            {email && <a className="wrap-anywhere" href={`mailto:${email}`}>{email}</a>}
            {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}
            {whatsapp && /^[1-9]\d{6,14}$/.test(whatsapp) && (
              <a className="inline-flex items-center gap-2" href={`https://wa.me/${whatsapp}`}>
                <svg className="size-4 shrink-0 text-champagne" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={siWhatsapp.path} /></svg>
                WhatsApp
              </a>
            )}
            {address && <p>{address}</p>}
          </address>
        </div>
        {footerGroups.map(({ title, links }) => (
          <nav key={title} className="grid content-start gap-3" aria-label={`Footer ${title}`}>
            <h2 className="text-base font-semibold tracking-normal text-champagne">{title}</h2>
            <ul className="grid gap-2 leading-relaxed">
              {links.map(({ text, href }) => <li key={href}><Link className="hover:text-champagne motion-safe:transition-colors" href={href}>{text}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div className="min-w-0">
          <h2 className="text-base font-semibold tracking-normal text-champagne">Stay Updated</h2>
          <p className="mt-3 text-sm leading-relaxed">Read our latest articles on software, automation and product design.</p>
          <Link className="button mt-3 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5" href="/blogs#latest-articles">Read the Blog <Chevron /></Link>
        </div>
      </div>
      <div className="bg-linear-to-b from-[#201524] to-[#120d17]">
        <div className="shell flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-3 text-sm">
          <span>© Soft Hill Technology</span>
          <a className="inline-flex items-center gap-1.5 hover:text-champagne" href="#top">Back to top <Chevron direction="up" /></a>
        </div>
      </div>
    </footer>
  );
}
