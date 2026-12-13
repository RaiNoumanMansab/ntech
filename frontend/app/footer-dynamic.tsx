"use client";

import Link from "next/link";
import { siFacebook, siInstagram, siWhatsapp, siX } from "simple-icons";
import PageSkeleton from "./page-skeleton";
import type { Contact, Service } from "./site-content";
import { useApiData } from "./use-api-data";

const socialIconClass = "button button-translucent size-10 min-h-0 p-0";

export function FooterLinks({ links }: { links: { text: string; href: string }[] }) {
  return (
    <ul className="grid gap-2 text-sm leading-relaxed min-[1120px]:text-base">
      {links.map(({ text, href }) => (
        <li key={href}>
          <Link className="inline-block wrap-anywhere py-0.5 hover:text-champagne motion-safe:transition-colors" href={href}>{text}</Link>
        </li>
      ))}
    </ul>
  );
}

export function FooterServices() {
  const services = useApiData<Service[]>("/api/services");
  if (services === undefined) return <PageSkeleton layout="footer" />;
  const items = Array.isArray(services) ? services : [];
  return <FooterLinks links={items.slice(0, 4).map(({ title, slug }) => ({ text: title, href: `/services/${slug}` }))} />;
}

export function FooterContact() {
  const contact = useApiData<Contact>("/api/contact");
  if (contact === undefined) return <PageSkeleton layout="footer" />;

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
      <address className="grid min-w-0 max-w-full gap-2 wrap-anywhere text-sm leading-relaxed not-italic [&_a:hover]:text-champagne">
        {email && <a className="wrap-anywhere" href={`mailto:${email}`}>{email}</a>}
        {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}
        {address && <p>{address}</p>}
      </address>
    </>
  );
}
