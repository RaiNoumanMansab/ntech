"use client";

import Link from "next/link";
import { siWhatsapp } from "simple-icons";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ProjectSummary } from "./projects/published-projects";
import type { Contact, Service } from "./site-content";
import { useApiData } from "./use-api-data";

type Answer = { text: string; links: { title: string; href: string }[] };
type Exchange = { question: string; answer: Answer };
type PendingExchange = Exchange & { id: string; conversationId: string };
const historyKey = "soft-hill-assistant-history";
const pendingKey = "soft-hill-assistant-pending";
const conversationKey = "soft-hill-assistant-conversation";

let conversationId: string | undefined;
let pendingExchanges: PendingExchange[] | undefined;
let syncing = false;

function queueExchange(exchange: Exchange) {
  const id = crypto.randomUUID();
  if (!conversationId) {
    try { conversationId = sessionStorage.getItem(conversationKey) ?? undefined; } catch {}
    conversationId ??= id;
    try { sessionStorage.setItem(conversationKey, conversationId); } catch {}
  }
  const queue = getPendingExchanges();
  queue.push({ ...exchange, id, conversationId });
  saveQueue(queue);
  void syncChat();
}

function getPendingExchanges() {
  if (pendingExchanges) return pendingExchanges;
  try {
    const stored = JSON.parse(sessionStorage.getItem(pendingKey) ?? "[]");
    pendingExchanges = Array.isArray(stored) ? stored : [];
  } catch {
    pendingExchanges = [];
  }
  return pendingExchanges;
}

function saveQueue(queue: PendingExchange[]) {
  try { sessionStorage.setItem(pendingKey, JSON.stringify(queue)); } catch {}
}

async function syncChat() {
  if (syncing) return;
  const queue = getPendingExchanges();
  syncing = true;
  try {
    while (queue.length) {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(queue[0]),
        signal: AbortSignal.timeout(30000),
        keepalive: true,
      });
      if (!response.ok && ![400, 413].includes(response.status)) break;
      queue.shift();
      saveQueue(queue);
    }
  } catch {
    // Keep unsent exchanges for the next retry.
  } finally {
    syncing = false;
  }
}

function readHistory(): Exchange[] {
  try {
    const stored = JSON.parse(sessionStorage.getItem(historyKey) ?? "[]");
    return Array.isArray(stored) ? stored.slice(-20) : [];
  } catch {
    return [];
  }
}
const prompts = [
  ["Explore services", "What services do you offer?"],
  ["See recent work", "Show me recent projects"],
  ["Start a project", "How do I start a project?"],
  ["Get a quote", "How can I request a quote?"],
  ["Talk to the team", "How can I contact your team?"],
];
const contactLink = { title: "Contact Us", href: "/contact#project-form" };

function AssistantIcon() {
  return <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3c.8 4.7 2.3 6.2 7 7-4.7.8-6.2 2.3-7 7-.8-4.7-2.3-6.2-7-7 4.7-.8 6.2-2.3 7-7Z" />
    <path d="M19 3v4m-2-2h4m-4 11v5m-2.5-2.5h5" />
  </svg>;
}

function ContactIcon({ label, href }: { label: "WhatsApp" | "Call"; href?: string }) {
  const className = "grid size-9 shrink-0 place-items-center rounded-lg text-champagne";
  const icon = label === "WhatsApp"
    ? <svg className="size-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siWhatsapp.path} /></svg>
    : <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-1.5 2a13 13 0 0 1-7.5-7.5L9 8 7 3Z" /></svg>;
  return href
    ? <a className={className + " hover:bg-white/10"} href={href} aria-label={label} title={label}>{icon}</a>
    : <button type="button" disabled className={className + " opacity-40"} aria-label={label + " unavailable"}>{icon}</button>;
}

function Chat({ onClose }: { onClose: () => void }) {
  const services = useApiData<Service[]>("/api/services");
  const projects = useApiData<ProjectSummary[]>("/api/projects");
  const contact = useApiData<Contact>("/api/contact");
  const phone = contact?.phone?.replace(/[^+\d]/g, "");
  const whatsapp = contact?.whatsapp && /^[1-9]\d{6,14}$/.test(contact.whatsapp) ? contact.whatsapp : null;
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState(readHistory);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);

  function handOff(href: string) {
    if (href === contactLink.href) {
      const topics = [...new Set(messages.slice(-4).map(({ question }) => question))];
      const context = ["From Ask Soft Hill", ...topics.map((topic) => `• ${topic}`)].join("\n");
      try {
        sessionStorage.setItem("soft-hill-enquiry-context", context);
        window.dispatchEvent(new Event("soft-hill-enquiry-context"));
      } catch {
        // Contact form remains available when browser storage is blocked.
      }
    }
    onClose();
  }

  function ask(question: string) {
    const query = question.trim().toLowerCase();
    if (!query) return;
    const terms = query.match(/[a-z0-9]{3,}/g) ?? [];
    const findMatches = <T extends { title: string; summary: string },>(items: T[]) =>
      items.map((item) => ({
        item,
        score: terms.reduce((total, term) =>
          total + (item.title.toLowerCase().includes(term) ? 3 : Number(item.summary.toLowerCase().includes(term))), 0),
      })).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, 3).map(({ item }) => item);

    let answer: Answer;
    if (/\b(price|pricing|cost|budget|timeline|quote|contact|start|estimate)\b/.test(query)) {
      answer = { text: "Tell us what you want to build and your expected timeline. The team can discuss scope, pricing and next steps with you.", links: [contactLink] };
    } else if (/\b(projects?|portfolio|examples?)\b/.test(query)) {
      const entries = projects ?? [];
      const matches = findMatches(entries);
      answer = {
        text: matches.length || entries.length ? "Here are a few projects you can explore." : "You can browse our work on the Projects page.",
        links: [...(matches.length ? matches : entries.slice(0, 3)).map(({ title, slug }) => ({ title, href: `/projects/${encodeURIComponent(slug)}` })), { title: "All projects", href: "/projects" }],
      };
    } else {
      const entries = services ?? [];
      const matches = findMatches(entries);
      const selected = matches.length ? matches : /\bservices?\b/.test(query) ? entries.slice(0, 3) : [];
      answer = {
        text: selected[0]?.summary || "I can point you to our services and projects. For a specific requirement, send the team a message.",
        links: [...selected.map(({ title, slug }) => ({ title, href: `/services/${encodeURIComponent(slug)}` })), { title: "All services", href: "/services" }, contactLink],
      };
    }
    const exchange = { question: question.trim(), answer };
    const nextMessages = [...messages.slice(-19), exchange];
    setMessages(nextMessages);
    queueExchange(exchange);
    try {
      sessionStorage.setItem(historyKey, JSON.stringify(nextMessages));
    } catch {
      // The chat remains usable if session storage is unavailable.
    }
    setDraft("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
  }

  return (
    <section id="site-assistant" aria-labelledby="site-assistant-title" className="flex h-[min(34rem,calc(100dvh-6rem))] w-[min(28rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.4rem] border border-[#ddc9b8] bg-[#f7efe8] text-ink shadow-[0_18px_55px_#2a172842]"
      onKeyDown={(event) => { if (event.key === "Escape") onClose(); }}>
      <header className="flex shrink-0 flex-wrap items-center gap-2 bg-[#322336] px-4 py-3 text-on-dark">
        <span className="grid size-9 place-items-center rounded-xl bg-champagne/15 text-champagne"><AssistantIcon /></span>
        <h2 id="site-assistant-title" className="mr-auto text-sm font-semibold text-champagne">Soft Hill Assistant</h2>
        <ContactIcon label="WhatsApp" href={whatsapp ? `https://wa.me/${whatsapp}` : undefined} />
        <ContactIcon label="Call" href={phone ? `tel:${phone}` : undefined} />
        <button type="button" autoFocus aria-label="Close chat" onClick={onClose} className="grid size-9 place-items-center rounded-full text-xl hover:bg-white/10">×</button>
      </header>
      <div ref={log} role="log" aria-label="Chat messages" className="grid min-h-0 flex-1 content-start gap-3 overflow-y-auto p-4 text-sm">
        <p className="max-w-[92%] rounded-2xl rounded-tl-sm border border-line bg-surface px-4 py-3 leading-relaxed">
          Hi, welcome to Soft Hill! I can help you explore our services, see what we’ve built, or figure out how to get your project started. What brings you here today?
        </p>
        <p className="text-xs text-muted">Chats are saved. Please keep sensitive information out of the chat.</p>
        {messages.map(({ question, answer }, index) => <div key={index} className="grid gap-2">
          <p className="max-w-[90%] justify-self-end wrap-anywhere rounded-2xl rounded-tr-sm bg-[#50364b] px-3.5 py-2.5 text-on-dark">{question}</p>
          <div className="grid gap-2 rounded-2xl rounded-tl-sm border border-line bg-surface p-3">
            <p>{answer.text}</p>
            {answer.links.map(({ title, href }) => <Link key={href} href={href} onClick={() => handOff(href)} className="flex items-center justify-between gap-2 rounded-lg bg-[#f4e9df] px-3 py-2 font-semibold text-accent hover:bg-champagne/35">{title} <span aria-hidden="true">›</span></Link>)}
          </div>
        </div>)}
      </div>
      {!messages.length && <div className="flex max-h-[30dvh] shrink-0 flex-wrap gap-2 overflow-y-auto border-t border-line px-4 py-3">
        {prompts.map(([label, prompt]) => <button key={label} type="button" onClick={() => { ask(prompt); input.current?.focus(); }} className="min-h-9 rounded-lg border border-line bg-surface px-3 text-left text-xs font-semibold text-accent hover:bg-champagne/25">{label}</button>)}
      </div>}
      <form onSubmit={submit} className="flex gap-2 border-t border-line bg-surface p-3">
        <input ref={input} value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={300} aria-label="Your question" placeholder="Ask a question…" className="min-w-0 flex-1 rounded-xl border border-line bg-[#faf4ec] px-3 text-base focus-visible:outline-2 focus-visible:outline-accent" />
        <button className="button px-3 text-sm disabled:opacity-50" disabled={!draft.trim()} type="submit">Send</button>
      </form>
    </section>
  );
}

export default function SiteAssistant() {
  const [open, setOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    void syncChat();
    const timer = window.setInterval(() => { void syncChat(); }, 15000);
    return () => window.clearInterval(timer);
  }, []);
  function close() {
    setOpen(false);
    launcher.current?.focus();
  }
  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid justify-items-end gap-3">
      {open && <Chat onClose={close} />}
      <button ref={launcher} type="button" aria-label={open ? "Close chat" : "Ask Soft Hill"} title={open ? "Close chat" : "Ask Soft Hill"} aria-expanded={open} aria-controls={open ? "site-assistant" : undefined} onClick={() => setOpen(!open)} className="grid size-12 place-items-center rounded-full border border-[#c19c7c] bg-linear-to-br from-[#faebd5] to-[#dfb98d] text-[#362336] shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        {open ? <span aria-hidden="true" className="text-xl">×</span> : <AssistantIcon />}
      </button>
    </div>
  );
}
