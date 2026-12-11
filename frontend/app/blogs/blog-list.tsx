"use client";

import Link from "next/link";
import Chevron from "../chevron";
import PageSkeleton from "../page-skeleton";
import type { Post } from "../site-content";
import { useApiData } from "../use-api-data";
import BlogCover from "./blog-cover";

export default function BlogList() {
  const posts = useApiData<Post[]>("/api/blogs");
  if (posts === undefined) {
    return (
      <>
        <h2 id="latest-articles">Latest articles</h2>
        <PageSkeleton layout="blogs" />
      </>
    );
  }

  const valid = Array.isArray(posts) ? posts : null;
  const featured = valid?.[0];
  const latest = valid?.slice(1) || [];

  return (
    <>
      {featured && (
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
      )}
      <h2 id="latest-articles">Latest articles</h2>
      {!valid?.length && <p role="status">{valid ? "No articles yet." : "Articles are temporarily unavailable."}</p>}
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
