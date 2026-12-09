import type { Metadata } from "next";
import Link from "next/link";
import Chevron from "../chevron";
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
          <Link className="blog-feature group" href={`/blogs/${featured.slug}`}>
            <div className="blog-art" aria-hidden="true"><i /><i /><i /></div>
            <div className="blog-feature-copy">
              <p className="blog-label">Featured · {featured.category}</p>
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              <span className="button mt-3.5">Read article <Chevron /></span>
            </div>
          </Link>
          <h2 id="latest-articles">Latest articles</h2>
          <div className="grid gap-3.5 min-[650px]:grid-cols-2">
            {latest.map((post) => (
              <article key={post.slug}>
                <Link
                  className="group flex h-full min-w-0 flex-col gap-3 rounded-2xl border border-line bg-surface bg-[radial-gradient(ellipse_at_top_right,#f2dfcb80,transparent_68%)] p-5 hover:border-[#c39c80] sm:p-6"
                  href={`/blogs/${post.slug}`}
                >
                  <p className="blog-label text-accent">{post.category}</p>
                  <h3 className="text-[clamp(1.2rem,2vw,1.55rem)] leading-snug text-ink">{post.title}</h3>
                  <p className="max-w-[51ch] leading-relaxed text-muted">{post.summary}</p>
                  <span className="button mt-auto self-start">
                    Read article <Chevron />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
