import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../page-hero";
import SiteHeader from "../site-header";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Practical articles from Soft Hill Technology on business software, automation, and product design.",
};

export default function BlogsPage() {
  const [featured, ...latest] = posts;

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
          <Link className="blog-feature" href={`/blogs/${featured.slug}`}>
            <div className="blog-art" aria-hidden="true"><i /><i /><i /></div>
            <div className="blog-feature-copy">
              <p className="blog-label">Featured · {featured.category}</p>
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              <span className="blog-link">Read article <span aria-hidden="true">↗</span></span>
            </div>
          </Link>
          <h2 id="latest-articles">Latest articles</h2>
          <div className="blog-grid">
            {latest.map((post) => (
              <article key={post.slug}>
                <Link className="blog-card" href={`/blogs/${post.slug}`}>
                  <p className="blog-label">{post.category}</p>
                  <div className="blog-card-copy">
                    <h3>{post.title}</h3>
                    <p>{post.summary}</p>
                  </div>
                  <span className="blog-card-arrow" aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer><div className="shell footer-layout"><Link href="/">Home</Link><Link href="/contact">Contact Us</Link></div></footer>
    </>
  );
}
