import PageHero from "../page-hero";
import SiteHeader from "../site-header";
import type { Metadata } from "next";
import Link from "next/link";
import { siWhatsapp } from "simple-icons";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to Soft Hill Technology about your software or automation project.",
};

function formatPhone(number: string) {
  return number.replace(/^\+92[\s()-]*(\d{3})[\s()-]*(\d{7})$/, "+92 ($1) $2");
}

export default function ContactPage() {
  const email = process.env.NTECH_CONTACT_EMAIL?.trim();
  const phone = process.env.SOFT_HILL_CONTACT_PHONE?.trim();
  const whatsappNumber = process.env.SOFT_HILL_WHATSAPP_NUMBER?.trim().replace(/[\s()+-]/g, "");
  const whatsappUrl = whatsappNumber && /^[1-9]\d{6,14}$/.test(whatsappNumber)
    ? `https://wa.me/${whatsappNumber}`
    : null;
  const address = process.env.SOFT_HILL_CONTACT_ADDRESS?.trim();
  const hours = process.env.SOFT_HILL_CONTACT_HOURS?.trim();

  return (
    <>
      <SiteHeader page="contact" />
      <main>
        <PageHero
          label="Contact Us"
          description="Tell us what you’re building and how we can help."
          action={{ href: "#project-form", label: "Start a project" }}
        >
          Let’s Build <em>Something Together.</em>
        </PageHero>
        <div className="contact-page">
          <ContactForm email={email} />
          <aside className="contact-guide" aria-labelledby="contact-guide-title">
            <h2 id="contact-guide-title">What to include</h2>
            <dl>
              <div><dt>Goal</dt><dd>The problem you want to solve and who it affects.</dd></div>
              <div><dt>Existing systems</dt><dd>The tools or workflows the new software needs to fit.</dd></div>
              <div><dt>Timeline</dt><dd>Your target launch date, if you have one.</dd></div>
            </dl>
          </aside>
          <dl className="contact-details" aria-label="Contact details">
            <div>
              <dt><span className="contact-detail-icon" aria-hidden="true">✉</span>Email</dt>
              <dd>{email ? <a href={`mailto:${email}`}>{email}</a> : "To be confirmed"}</dd>
            </div>
            <div>
              <dt><span className="contact-detail-icon" aria-hidden="true">☎</span>Call Us</dt>
              <dd className="contact-number-list">
                {whatsappUrl && whatsappNumber && (
                  <a className="contact-number" href={whatsappUrl} aria-label={`WhatsApp ${formatPhone(`+${whatsappNumber}`)}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={siWhatsapp.path} /></svg>
                    <span>{formatPhone(`+${whatsappNumber}`)}</span>
                  </a>
                )}
                {phone && (
                  <a className="contact-number" href={`tel:${phone.replace(/[^+\d]/g, "")}`} aria-label={`Call ${formatPhone(phone)}`}>
                    <span className="contact-phone-icon" aria-hidden="true">📞︎</span>
                    <span>{formatPhone(phone)}</span>
                  </a>
                )}
                {!phone && !whatsappUrl && "To be confirmed"}
              </dd>
            </div>
            <div>
              <dt><span className="contact-detail-icon" aria-hidden="true">⌖</span>Our Location</dt>
              <dd>{address || "To be confirmed"}</dd>
            </div>
            <div>
              <dt><span className="contact-detail-icon" aria-hidden="true">◷</span>Working Hours</dt>
              <dd>{hours || "To be confirmed"}</dd>
            </div>
          </dl>
        </div>
      </main>
      <footer>
        <div className="shell footer-layout">
          <nav aria-label="Footer navigation"><Link href="/#about">About</Link><Link href="/services">Solutions</Link><Link href="/industries">Industries</Link></nav>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
