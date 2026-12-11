import PageHero from "../page-hero";
import SiteHeader from "../site-header";
import { pageMetadata } from "../seo";
import ContactForm from "./contact-form";
import ContactArtwork from "./contact-artwork";
import ContactDetails from "./contact-details";

export const metadata = pageMetadata("/contact", "Contact Us", "Talk to Soft Hill Technology about your software or automation project.");

export default function ContactPage() {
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
          <ContactForm />
          <ContactArtwork />
          <ContactDetails />
        </div>
      </main>
    </>
  );
}
