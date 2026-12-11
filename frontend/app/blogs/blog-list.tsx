"use client";

import Link from "next/link";
import Chevron from "../chevron";
import PageSkeleton from "../page-skeleton";
import type { Post } from "../site-content";
import { useApiData } from "../use-api-data";
import BlogCover from "./blog-cover";

function LatestHeader() {
  return (
    <div className="mb-7 text-center">
      <h2 id="latest-articles" className="text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold tracking-tight text-ink">
        Latest articles
      </h2>
      <p className="mx-auto mt-2 max-w-[54ch] text-sm leading-relaxed text-muted sm:text-base">
        Practical notes on software architecture, workflow automation and product design.
      </p>
    </div>
  );
}

export default function BlogList() {
  const posts = useApiData<Post[]>("/api/blogs");
  if (posts === undefined) {
    return (
      <>
        <LatestHeader />
        <PageSkeleton layout="blogs" />
      </>
    );
  }

  const valid = Array.isArray(posts) ? posts : null;
  const featured = valid?.[0];
  const latest = valid?.slice(1) || [];
  const gridCols = latest.length === 1
    ? "mx-auto max-w-3xl"
    : latest.length >= 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2";

  return (
    <>
      {featured && (
        <Link
          className="group mb-12 grid overflow-hidden rounded-2xl border border-[#ece5dc] bg-white shadow-[0_10px_30px_-16px_rgba(25,18,29,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d6c2ac] hover:shadow-[0_18px_38px_-14px_rgba(25,18,29,0.16)] md:grid-cols-[0.9fr_1.1fr]"
          href={`/blogs/${featured.slug}`}
        >
          {featured.photo ? (
            <BlogCover
              src={featured.photo}
              className="aspect-4/3 h-full min-h-44 rounded-none motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-[1.03] sm:min-h-52"
            />
          ) : (
            <div className="blog-art" aria-hidden="true"><i /><i /><i /></div>
          )}
          <div className="flex flex-col justify-center p-6 sm:p-7 lg:p-8">
            <p className="text-[0.72rem] font-bold tracking-[0.09em] text-[#b88642] uppercase">
              Featured · {featured.category}
            </p>
            <h2 className="mt-2 text-[clamp(1.25rem,2.1vw,1.65rem)] leading-snug font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
              {featured.title}
            </h2>
            <p className="mt-2.5 line-clamp-3 max-w-[52ch] text-sm leading-relaxed text-muted">{featured.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
              Read article <Chevron />
            </span>
          </div>
        </Link>
      )}

      <LatestHeader />

      {!valid?.length && (
        <p className="text-center text-muted" role="status">
          {valid ? "No articles yet." : "Articles are temporarily unavailable."}
        </p>
      )}

      <div className={`grid gap-5 ${gridCols}`}>
        {latest.map((post) => (
          <article key={post.slug} className="min-w-0">
            <Link
              className="group flex h-full min-w-0 flex-col rounded-2xl border border-[#ece5dc] bg-white p-4 shadow-[0_8px_28px_-14px_rgba(25,18,29,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d6c2ac] hover:shadow-[0_16px_36px_-14px_rgba(25,18,29,0.14)]"
              href={`/blogs/${post.slug}`}
            >
              {post.photo && (
                <BlogCover
                  src={post.photo}
                  className="mb-3 h-36 sm:h-40 motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-[1.03]"
                />
              )}
              <h3 className="text-[1.1rem] leading-snug font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mt-1 text-[0.68rem] font-bold tracking-[0.08em] text-[#b88642] uppercase">
                {post.category}
              </p>
              <p className="mt-2 line-clamp-2 text-[0.84rem] leading-relaxed text-muted">
                {post.summary}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-accent transition-transform group-hover:translate-x-0.5">
                Read article <Chevron />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
