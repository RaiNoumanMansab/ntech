import Image from "next/image";
import Link from "next/link";
import Chevron from "./chevron";
import { FooterContact, FooterLinks, FooterServices } from "./footer-dynamic";
import { industryAnchor } from "./industry-catalog";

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

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-champagne/30 bg-night bg-[radial-gradient(ellipse_at_12%_0%,#4a3046,transparent_52%),linear-gradient(140deg,#251a29,#17101c)] text-muted-on-dark [&_a:focus-visible]:outline-champagne">
      <div className="shell grid grid-cols-2 gap-x-4 gap-y-6 py-6 min-[760px]:grid-cols-4 min-[760px]:gap-x-6 min-[760px]:py-8 min-[1120px]:grid-cols-[minmax(0,1.15fr)_minmax(0,.7fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-full grid min-w-0 content-start justify-items-start gap-3 border-b border-champagne/20 pb-5 min-[1120px]:col-span-1 min-[1120px]:border-b-0 min-[1120px]:pb-0">
          <Link href="/" aria-label="Soft Hill Technology home" className="site-logo max-w-full rounded-lg border border-champagne/60 bg-surface">
            <Image src="/Soft%20Hill%20Technology%20Logo.png" alt="Soft Hill Technology" width={240} height={80} />
          </Link>
          <p className="max-w-[28ch] text-sm leading-relaxed">Custom software and AI automation for everyday business workflows.</p>
          <FooterContact />
        </div>
        {footerGroups.map(({ title, links }) => (
          <nav key={title} className="grid min-w-0 content-start gap-2.5" aria-label={`Footer ${title}`}>
            <h2 className="text-base font-semibold tracking-normal text-champagne">{title}</h2>
            {links ? <FooterLinks links={links} /> : <FooterServices />}
          </nav>
        ))}
        <div className="min-w-0">
          <h2 className="text-base font-semibold tracking-normal text-champagne">Stay Updated</h2>
          <p className="mt-3 text-sm leading-relaxed">Read our latest articles on software, automation and product design.</p>
          <Link className="button mt-3 max-w-full gap-1.5 px-2.5 text-center text-sm sm:px-3.5 [&>svg]:shrink-0 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5" href="/blogs#latest-articles">Read the Blog <Chevron /></Link>
        </div>
      </div>
      <div className="bg-linear-to-b from-[#201524] to-[#120d17]">
        <div className="shell flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2 text-sm">
          <span className="min-w-0 wrap-anywhere">© Soft Hill Technology</span>
          <a className="inline-grid size-11 shrink-0 place-items-center rounded-lg border border-champagne/25 text-champagne hover:border-champagne hover:bg-champagne/10" href="#top" aria-label="Back to top">
            <Chevron direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
