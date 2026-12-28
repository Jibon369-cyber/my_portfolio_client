import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
} from "lucide-react";

import {
  getNextProject,
  getProject,
  projects,
} from "@/content/projects";
import { siteConfig } from "@/content/site";
import { GitHubIcon } from "@/components/icons";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — case study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — case study`,
      description: project.tagline,
      url: `${siteConfig.url}/projects/${project.slug}`,
      images: [{ url: project.cover.src, alt: project.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — case study`,
      description: project.tagline,
      images: [project.cover.src],
    },
  };
}

function SectionBlock({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border pt-8 first:border-t-0 first:pt-0">
      <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {number} — {title}
      </p>
      <div className="prose-portfolio mt-4 max-w-none">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.tagline,
    url: `${siteConfig.url}/projects/${project.slug}`,
    image: `${siteConfig.url}${project.cover.src}`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    keywords: project.tech.join(", "),
    genre: project.category,
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="border-b border-border">
          <div className="container-page py-10 sm:py-14">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/projects" className="hover:text-foreground">
                    Projects
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-foreground" aria-current="page">
                  {project.title}
                </li>
              </ol>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="tag tag-brand">{project.category}</span>
              <span className="tag">{project.status}</span>
              <span className="tag">{project.year}</span>
            </div>

            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              {project.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary"
              >
                Live demo
                <ExternalLink aria-hidden="true" />
              </a>
              {project.repos.map((repo) => (
                <a
                  key={repo.href}
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-outline"
                >
                  <GitHubIcon className="size-4" />
                  {repo.label}
                </a>
              ))}
            </div>

            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Role", value: project.role },
                { label: "Timeline", value: project.timeline },
                { label: "Year", value: project.year },
                { label: "Type", value: project.category },
              ].map((item) => (
                <div key={item.label} className="bg-card p-4">
                  <dt className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="container-page py-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
        </div>

        <div className="container-page grid gap-10 pb-16 lg:grid-cols-12 lg:gap-14">
          <div className="grid gap-10 lg:col-span-8">
            <SectionBlock id="problem" number="01" title="The problem">
              {project.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </SectionBlock>

            <SectionBlock id="role" number="02" title="My role">
              {project.roleDetails.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </SectionBlock>

            <SectionBlock id="features" number="03" title="Key features">
              <div className="not-prose grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-border bg-card p-4"
                  >
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </SectionBlock>

            <SectionBlock id="stack" number="04" title="Tech stack">
              <div className="not-prose overflow-hidden rounded-xl border border-border">
                <dl className="divide-y divide-border">
                  {project.stack.map((row) => (
                    <div
                      key={row.area}
                      className="grid gap-1 bg-card px-4 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4"
                    >
                      <dt className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        {row.area}
                      </dt>
                      <dd className="text-sm">{row.technologies}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </SectionBlock>

            <SectionBlock
              id="challenges"
              number="05"
              title="Challenges & solutions"
            >
              <div className="not-prose grid gap-5">
                {project.challenges.map((challenge, index) => (
                  <div
                    key={challenge.title}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <p className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-brand">
                      Challenge 0{index + 1}
                    </p>
                    <h3 className="mt-2 text-base font-semibold tracking-[-0.01em]">
                      {challenge.title}
                    </h3>
                    <div className="mt-3 grid gap-3 text-sm leading-6 text-muted-foreground">
                      <p>
                        <span className="font-medium text-foreground">
                          Problem:{" "}
                        </span>
                        {challenge.problem}
                      </p>
                      <p>
                        <span className="font-medium text-foreground">
                          Solution:{" "}
                        </span>
                        {challenge.solution}
                      </p>
                    </div>
                    {challenge.code ? (
                      <div className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-[#0b0d0b]">
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/45">
                          <span>{challenge.codeLanguage ?? "code"}</span>
                          <span>snippet</span>
                        </div>
                        <pre className="overflow-x-auto p-4 font-mono text-[0.75rem] leading-6 text-[#e8f0e6]">
                          <code>{challenge.code}</code>
                        </pre>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </SectionBlock>

            <SectionBlock id="result" number="06" title="Result">
              {project.result.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </SectionBlock>

            <section
              id="screens"
              className="scroll-mt-24 border-t border-border pt-8"
            >
              <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                07 — Screens
              </p>
              <div className="mt-4 columns-1 gap-4 sm:columns-2 [&>*]:mb-4 [&>*]:break-inside-avoid">
                {project.gallery.map((item) => {
                  const isPortrait = item.src.height > item.src.width;
                  return (
                    <figure
                      key={item.caption}
                      className="overflow-hidden rounded-xl border border-border bg-card"
                    >
                      <div
                        className={`relative overflow-hidden bg-muted ${
                          isPortrait ? "aspect-[9/16]" : "aspect-[16/10]"
                        }`}
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          placeholder="blur"
                          sizes="(min-width: 1024px) 400px, 100vw"
                          className="object-cover object-top"
                        />
                      </div>
                      <figcaption className="px-4 py-3 text-xs leading-5 text-muted-foreground">
                        {item.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="grid gap-4 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  At a glance
                </p>
                <ul className="mt-4 grid gap-2.5">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Stack
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Links
                </p>
                <div className="mt-3 grid gap-2">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-between gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Live demo
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                  {project.repos.map((repo) => (
                    <a
                      key={repo.href}
                      href={repo.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {repo.label}
                      <GitHubIcon className="size-3.5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-brand/25 bg-brand-soft p-5">
                <p className="text-sm font-semibold">Need a similar build?</p>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                  I can scope a focused version of this for your business, with
                  a fixed quote and milestones.
                </p>
                <Link href="/contact" className="btn btn-primary btn-sm mt-4 w-full">
                  Start a conversation
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <div className="border-t border-border bg-card/30">
          <div className="container-page py-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All projects
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/20 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Next case study
                </p>
                <p className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                  {nextProject.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {nextProject.tagline}
                </p>
              </div>
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-brand/40 group-hover:text-brand">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
