import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3, Rss } from "lucide-react";

import { posts } from "@/content/posts";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Short technical notes from Al Amin Hossain Jibon on Next.js, Better Auth, MongoDB schema design and web performance.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.name} — Notes`,
    url: `${siteConfig.url}/blog`,
    description:
      "Technical notes on Next.js, authentication, MongoDB and performance.",
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteConfig.url}/blog/${post.slug}`,
      datePublished: post.date,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0 grid-bg opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="container-page relative py-14 sm:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Notes</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Things I had to learn the hard way.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Short write-ups about bugs I hit, schemas I changed and
                performance budgets I use. Written for the next developer who
                searches the same error.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-muted-foreground">
              <Rss className="size-3.5" aria-hidden="true" />
              {posts.length} posts
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-4">
            {posts.map((post, index) => (
              <article key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/20 sm:p-6 lg:grid-cols-12 lg:items-start lg:gap-8"
                >
                  <div className="lg:col-span-3">
                    <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {post.displayDate}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
                      <Clock3 className="size-3" aria-hidden="true" />
                      {post.readingTime}
                    </p>
                    <p className="mt-3 font-mono text-5xl font-medium tracking-[-0.06em] text-border">
                      0{index + 1}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] transition-colors group-hover:text-brand sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex lg:col-span-1 lg:justify-end">
                    <span className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-brand/40 group-hover:text-brand">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            No newsletter, no content mill. These are notes from real projects.
          </p>
        </div>
      </section>
    </>
  );
}
