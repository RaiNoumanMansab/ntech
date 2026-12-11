import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageSkeleton from "../../page-skeleton";
import Chevron from "../../chevron";
import SiteHeader from "../../site-header";
import { getSiteContent } from "../../site-content";
import BlogCover from "../blog-cover";

type ArticleProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getSiteContent("blogs"))?.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return pageMetadata(`/blogs/${encodeURIComponent(post.slug)}`, post.title, post.summary, "article");
}

export default function ArticlePage({ params }: ArticleProps) {
  return (
    <>
      <SiteHeader page="article" />
      <main>
        <Suspense fallback={<PageSkeleton layout="detail" />}>
          <ArticleContent params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function ArticleContent({ params }: ArticleProps) {
  const { slug } = await params;
  const post = (await getSiteContent("blogs"))?.find((entry) => entry.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <header className="blog-hero">
        <div className="shell hero-frame blog-article-heading">
          <Link className="blog-link" href="/blogs"><Chevron direction="left" /> All articles</Link>
          <p className="eyebrow eyebrow-raised">{post.category}</p>
          <h1>{post.title}</h1>
          <p>{post.summary}</p>
        </div>
      </header>
      <div className="shell blog-article-body">
        {post.photo && <BlogCover src={post.photo} />}
        {post.sections.map(([heading, body]) => (
          <section key={heading}><h2>{heading}</h2><p>{body}</p></section>
        ))}
        <Link className="button" href="/contact">Discuss your project</Link>
      </div>
    </article>
  );
}
