"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { createPortal } from "react-dom";

type Notification = { kind: "success" | "error"; message: string };

function enquiryId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const hex = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const variant = ((parseInt(hex[16], 16) & 3) | 8).toString(16);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-${variant}${hex.slice(17, 20)}-${hex.slice(20)}`;
}

export default function ContactForm() {
  const [notice, setNotice] = useState<Notification | null>(null);
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const lastRequest = useRef<{ body: string; id: string } | null>(null);

  useEffect(() => {
    function prefillMessage() {
      if (window.location.pathname !== "/contact") return;
      const textarea = messageField.current;
      if (!textarea || textarea.value.trim()) return;
      try {
        const context = sessionStorage.getItem("soft-hill-enquiry-context");
        if (context) textarea.value = context.slice(0, textarea.maxLength);
      } catch {
        // The visitor can still write their own message.
      }
    }
    prefillMessage();
    window.addEventListener("soft-hill-enquiry-context", prefillMessage);
    return () => window.removeEventListener("soft-hill-enquiry-context", prefillMessage);
  }, []);

  useEffect(() => {
    if (notice?.kind !== "success") return;
    const timeout = window.setTimeout(() => setNotice(null), 7000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  async function sendEnquiry(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const phone = String(fields.get("phone") ?? "").trim();
    const countryCode = String(fields.get("countryCode") ?? "");
    const fullPhone = phone.startsWith("+") ? phone : `${countryCode} ${phone}`.trim();
    const enquiry = {
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      phone: fullPhone,
      message: String(fields.get("message") ?? "").trim(),
    };
    const body = JSON.stringify(enquiry);
    pending.current = true;
    setSending(true);
    setNotice(null);
    try {
      if (lastRequest.current?.body !== body) lastRequest.current = { body, id: enquiryId() };
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, requestId: lastRequest.current.id }),
      });
      const result = await response.json();
      if (!response.ok || !result.received) {
        setNotice({ kind: "error", message: result.error || "Unable to send your enquiry. Please try again." });
        return;
      }
      setNotice({ kind: "success", message: "Thank you for getting in touch." });
      form.reset();
      try { sessionStorage.removeItem("soft-hill-enquiry-context"); } catch {}
      lastRequest.current = null;
    } catch {
      setNotice({ kind: "error", message: "Unable to send your enquiry. Please try again." });
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <section className="project-form-panel" id="project-form" aria-label="Project enquiry">
      <form className="project-enquiry" method="post" onSubmit={sendEnquiry} aria-busy={sending}>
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
        <label className="project-field-wide">Message <span className="required-mark" aria-hidden="true">*</span><textarea ref={messageField} name="message" rows={3} maxLength={1500} placeholder="Tell us about your project, goals and expected timeline." required /></label>
        <button type="submit" className="button project-field-wide disabled:opacity-60" disabled={sending}>
          {sending ? "Sending…" : "Send Message"}
        </button>
      </form>
      {notice && createPortal(
        <div className={`fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex w-96 max-w-[calc(100%-2rem)] items-start gap-3 rounded-xl border bg-surface p-3.5 text-ink shadow-lg ${notice.kind === "success" ? "border-emerald-800/30" : "border-rose-800/30"}`}>
          <span aria-hidden="true" className={`grid size-8 shrink-0 place-items-center rounded-lg font-bold ${notice.kind === "success" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>
            {notice.kind === "success" ? "✓" : "!"}
          </span>
          <div className="min-w-0 flex-1" role={notice.kind === "success" ? "status" : "alert"}>
            <p className="font-semibold">{notice.kind === "success" ? "Message sent" : "Message could not be sent"}</p>
            <p className="mt-1 text-sm leading-snug text-muted">{notice.message}</p>
          </div>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notification" className="grid size-8 shrink-0 place-items-center rounded-lg text-xl text-muted hover:bg-line focus-visible:outline-2 focus-visible:outline-accent">
            ×
          </button>
        </div>,
        document.body,
      )}
    </section>
  );
}
