import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock3 } from "lucide-react";

import { getPost, posts } from "@/content/posts";
import { siteConfig } from "@/content/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [siteConfig.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const index = posts.findIndex((item) => item.slug === post.slug);
  const nextPost = posts[(index + 1) % posts.length];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    url: `${siteConfig.url}/blog/${post.slug}`,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    keywords: post.tags.join(", "),
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <header className="border-b border-border">
          <div className="container-page py-10 sm:py-14">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/blog" className="hover:text-foreground">
                    Notes
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="max-w-[16rem] truncate text-foreground" aria-current="page">
                  {post.title}
                </li>
              </ol>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.03] tracking-[-0.045em] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span>{post.displayDate}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="size-3.5" aria-hidden="true" />
                {post.readingTime}
              </span>
              <span>By {siteConfig.name}</span>
            </div>
          </div>
        </header>

        <div className="container-page grid gap-10 py-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="prose-portfolio">
              <p className="text-lg leading-8">{post.intro}</p>

              <div className="not-prose my-8 rounded-2xl border border-brand/25 bg-brand-soft p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-brand">
                  What this covers
                </p>
                <ul className="mt-3 grid gap-2">
                  {post.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex items-start gap-2 text-sm leading-6">
                      <Check className="mt-1 size-3.5 shrink-0 text-brand" aria-hidden="true" />
                      <span className="text-muted-foreground">{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.code ? (
                    <div className="not-prose my-5 overflow-hidden rounded-xl border border-white/10 bg-[#0b0d0b]">
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/45">
                        <span>{section.code.language}</span>
                        <span>snippet</span>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-[0.78rem] leading-6 text-[#e8f0e6]">
                        <code>{section.code.code}</code>
                      </pre>
                    </div>
                  ) : null}
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-card p-5">
              <p className="text-sm font-semibold">Working through something similar?</p>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                I am happy to compare notes or help you ship the fix. Send a
                short message with the error and the stack.
              </p>
              <Link href="/contact" className="btn btn-primary btn-sm mt-4">
                Ask me about it
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="grid gap-4 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Written by
                </p>
                <p className="mt-3 text-sm font-semibold">{siteConfig.name}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Full-stack developer in Chittagong. I write about the problems I
                  actually hit while shipping Next.js, Express and MongoDB
                  products.
                </p>
                <Link href="/#about" className="link-arrow mt-3 text-xs">
                  More about me
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  More notes
                </p>
                <ul className="mt-3 grid gap-3">
                  {posts
                    .filter((item) => item.slug !== post.slug)
                    .map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/blog/${item.slug}`}
                          className="group block"
                        >
                          <p className="text-sm font-medium leading-snug transition-colors group-hover:text-brand">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[0.7rem] text-muted-foreground">
                            {item.displayDate} · {item.readingTime}
                          </p>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        <div className="border-t border-border bg-card/30">
          <div className="container-page py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                All notes
              </Link>
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-medium"
              >
                <span className="text-muted-foreground">Next:</span>
                <span className="max-w-[24rem] truncate transition-colors group-hover:text-brand">
                  {nextPost.title}
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
