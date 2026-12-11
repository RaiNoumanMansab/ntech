import { pageMetadata } from "../seo";
import PageHero from "../page-hero";
import SiteHeader from "../site-header";
import BlogList from "./blog-list";

export const metadata = pageMetadata("/blogs", "Blogs", "Practical articles from Soft Hill Technology on business software, automation, and product design.");

export default function BlogsPage() {
  return (
    <>
      <SiteHeader page="blogs" />
      <main>
        <PageHero
          label="Soft Hill Blog"
          description="Practical advice on choosing software, automating workflows, and designing tools that fit your team."
          action={{ href: "#latest-articles", label: "Explore articles" }}
        >
          Ideas For Building <em>Better Software.</em>
        </PageHero>
        <section className="shell blog-list" aria-labelledby="latest-articles">
          <BlogList />
        </section>
      </main>
    </>
  );
}
