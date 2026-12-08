"use client";

import { useState, type SubmitEvent } from "react";

export default function ContactForm({ email }: { email?: string }) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");

  function prepareEnquiry(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const phone = String(fields.get("phone") ?? "").trim();
    const countryCode = String(fields.get("countryCode") ?? "");
    const fullPhone = phone.startsWith("+") ? phone : `${countryCode} ${phone}`.trim();
    const body = [
      `Name: ${String(fields.get("name")).trim()}`,
      `Email: ${String(fields.get("email")).trim()}`,
      `Phone: ${fullPhone}`,
      "",
      String(fields.get("message")).trim(),
    ].join("\n");

    setDraft(body);
    setStatus(email ? "Your enquiry is ready to open in your email app." : "Your enquiry is ready to copy.");
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Enquiry copied.");
    } catch {
      setStatus("Select and copy the enquiry text below.");
    }
  }

  return (
    <section className="project-form-panel" id="project-form" aria-label="Project enquiry">
      <form className="project-enquiry" method="post" onSubmit={prepareEnquiry}>
        <label>Name <span className="required-mark" aria-hidden="true">*</span><input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email <span className="required-mark" aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <div className="project-field-wide">
          <label htmlFor="enquiry-phone">Phone <span className="required-mark" aria-hidden="true">*</span></label>
          <div className="project-phone">
            <select name="countryCode" aria-label="Country calling code" autoComplete="tel-country-code" defaultValue="+92">
              <option value="+92">+92</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
              <option value="+61">+61</option>
              <option value="+91">+91</option>
              <option value="+966">+966</option>
              <option value="+971">+971</option>
              <option value="" aria-label="Other code, enter the full number">+</option>
            </select>
            <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel-national" placeholder="Phone number" maxLength={40} required />
          </div>
        </div>
        <label className="project-field-wide">Message <span className="required-mark" aria-hidden="true">*</span><textarea name="message" rows={3} maxLength={1500} placeholder="Tell us about your project, goals and expected timeline." required /></label>
        <button type="submit" className="button primary project-field-wide">Send Message</button>
      </form>
      <p className="project-form-status" role="status">{status}</p>
      {draft && (
        <div className="project-draft">
          <label>Enquiry draft<textarea value={draft} rows={5} readOnly /></label>
          <div className="project-draft-actions">
            {email && <a className="button primary" href={`mailto:${email}?subject=Soft%20Hill%20Technology%20project%20enquiry&body=${encodeURIComponent(draft)}`}>Open email app</a>}
            <button type="button" className="button project-copy" onClick={copyDraft}>Copy enquiry</button>
          </div>
        </div>
      )}
    </section>
  );
}
