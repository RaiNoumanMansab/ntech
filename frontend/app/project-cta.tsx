import Link from "next/link";

export default function ProjectCta() {
  return (
    <section
      className="shell my-[clamp(22px,4vw,46px)] rounded-2xl border border-line bg-surface bg-[radial-gradient(circle,#895d4626_1px,transparent_1.5px),radial-gradient(ellipse_at_top,#f4e2c9,transparent_74%)] bg-size-[24px_24px,100%_100%] px-5 py-[clamp(24px,3.5vw,48px)] text-center text-ink"
      id="contact"
      aria-labelledby="contact-title"
    >
      <h2 className="text-(length:--font-section-title)" id="contact-title">
        Ready to <em className="text-accent not-italic">start a project?</em>
      </h2>
      <p className="mx-auto mt-3 max-w-[55ch] leading-relaxed text-muted">
        Tell us what you want to build, who will use it, and what you’d like it to achieve.
      </p>
      <div className="mx-auto mt-5 grid max-w-100 gap-2.5 min-[400px]:grid-cols-2">
        <Link className="button" href="/contact#project-form">
          Start a Project
        </Link>
        <Link className="button border-[#866476] bg-night/90 text-on-dark hover:border-[#a4788b] hover:bg-accent hover:text-on-dark" href="/contact">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
