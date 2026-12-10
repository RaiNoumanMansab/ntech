import { Suspense } from "react";
import PageSkeleton from "../page-skeleton";
import type { Metadata } from "next";
import Link from "next/link";
import Chevron from "../chevron";
import PageHero from "../page-hero";
import SiteHeader from "../site-header";
import { getSiteContent } from "../site-content";
import BlogCover from "./blog-cover";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Practical articles from Soft Hill Technology on business software, automation, and product design.",
};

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
          <Suspense fallback={null}>
            <FeaturedArticle />
          </Suspense>
          <h2 id="latest-articles">Latest articles</h2>
          <Suspense fallback={<PageSkeleton layout="blogs" />}>
            <BlogArticles />
          </Suspense>
        </section>
      </main>
    </>
  );
}

async function BlogArticles() {
  const posts = await getSiteContent("blogs");
  const latest = posts?.slice(1) || [];
  return (
    <>
      {!posts?.length && <p role="status">{posts ? "No articles yet." : "Articles are temporarily unavailable."}</p>}
      <div className="grid gap-3.5 min-[650px]:grid-cols-2">
        {latest.map((post) => (
          <article key={post.slug}>
            <Link
              className="group flex h-full min-w-0 flex-col gap-3 rounded-2xl border border-line bg-surface bg-[radial-gradient(ellipse_at_top_right,#f2dfcb80,transparent_68%)] p-5 hover:border-[#c39c80] sm:p-6"
              href={`/blogs/${post.slug}`}
            >
              {post.photo && <BlogCover src={post.photo} />}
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
    </>
  );
}

async function FeaturedArticle() {
  const [featured] = await getSiteContent("blogs") || [];
  if (!featured) return null;
  return (
    <Link className="blog-feature group" href={`/blogs/${featured.slug}`}>
      {featured.photo ? <BlogCover src={featured.photo} className="h-full min-h-40 rounded-none" /> :
        <div className="blog-art" aria-hidden="true"><i /><i /><i /></div>}
      <div className="blog-feature-copy">
        <p className="blog-label">Featured · {featured.category}</p>
        <h2>{featured.title}</h2>
        <p>{featured.summary}</p>
        <span className="button mt-3.5">Read article <Chevron /></span>
      </div>
    </Link>
  );
}
