"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export default function SiteHeader({ page }: { page: "home" | "about" | "contact" | "blogs" | "article" | "services" | "service-detail" | "projects" | "project-detail" }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isHome = page === "home";
  const projectHref = page === "contact" ? "#project-form" : "/contact";

  return (
    <header className="site-header">
      <div className="shell navigation" onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
        <Link className="site-logo" href={isHome ? "#top" : "/"} aria-label="Soft Hill Technology home" onClick={() => setOpen(false)}>
          <Image src="/Soft%20Hill%20Technology%20Logo.png" alt="Soft Hill Technology" width={240} height={80} loading="eager" />
        </Link>
        <button ref={toggle} className="button nav-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        <nav id="main-navigation" aria-label="Main navigation" data-open={open}>
          <Link href={isHome ? "#top" : "/"} data-active={isHome} aria-current={isHome ? "page" : undefined} onClick={() => setOpen(false)}>Home</Link>
          <Link href="/about" data-active={page === "about"} aria-current={page === "about" ? "page" : undefined} onClick={() => setOpen(false)}>About Us</Link>
          <Link href="/services" data-active={page === "services" || page === "service-detail"} aria-current={page === "services" ? "page" : undefined} onClick={() => setOpen(false)}>Services</Link>
          <Link href="/projects" data-active={page === "projects" || page === "project-detail"} aria-current={page === "projects" ? "page" : undefined} onClick={() => setOpen(false)}>Projects</Link>
          <Link href="/blogs" data-active={page === "blogs" || page === "article"} aria-current={page === "blogs" ? "page" : undefined} onClick={() => setOpen(false)}>Blogs</Link>
          <Link href="/contact" data-active={page === "contact"} aria-current={page === "contact" ? "page" : undefined} onClick={() => setOpen(false)}>Contact Us</Link>
          <Link className="button nav-project nav-project-mobile" href={projectHref} onClick={() => setOpen(false)}>START A PROJECT</Link>
        </nav>
        <Link className="button nav-project" href={projectHref} onClick={() => setOpen(false)}>START A PROJECT</Link>
      </div>
    </header>
  );
}
