"use client";

import { siWhatsapp } from "simple-icons";
import PageSkeleton from "../page-skeleton";
import type { Contact } from "../site-content";
import { useApiData } from "../use-api-data";

function formatPhone(number: string) {
  return number.replace(/^\+92[\s()-]*(\d{3})[\s()-]*(\d{7})$/, "+92 ($1) $2");
}

export default function ContactDetails() {
  const contact = useApiData<Contact>("/api/contact");
  if (contact === undefined) return <PageSkeleton layout="contact" />;

  const { email, phone, whatsapp: whatsappNumber, address, hours } = contact || {};
  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;

  return (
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
  );
}
