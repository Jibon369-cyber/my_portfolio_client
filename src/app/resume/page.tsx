import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";

import { education, experience, languages } from "@/content/experience";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { siteConfig } from "@/content/site";
import { targetRoles } from "@/content/experience";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume for Al Amin Hossain Jibon, a remote junior full-stack developer focused on Next.js, React, Node.js, Express and MongoDB.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="no-print mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              One-page resume
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              The PDF mirrors this page. Last updated November 2026.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={siteConfig.resumePath} download className="btn btn-primary btn-sm">
              Download PDF
              <Download aria-hidden="true" />
            </a>
            <PrintButton />
          </div>
        </div>

        <article className="print-card rounded-2xl border border-border bg-card p-6 sm:p-10">
          <header className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                {siteConfig.name}
              </h1>
              <p className="mt-1 text-base font-medium text-brand">
                Full-Stack Developer · Next.js / Node.js / MongoDB
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {siteConfig.location} · {siteConfig.timezone}
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="grid gap-1 text-xs text-muted-foreground sm:text-right">
              <a
                href={siteConfig.socials.linkedin.href}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-foreground"
              >
                linkedin.com/in/{siteConfig.socials.linkedin.handle}
              </a>
              <a
                href={siteConfig.socials.github.href}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-foreground"
              >
                github.com/{siteConfig.socials.github.handle.replace("@", "")}
              </a>
              <a href={siteConfig.url} className="hover:text-foreground">
                {siteConfig.url.replace(/^https?:\/\//, "")}
              </a>
            </div>
          </header>

          <section className="print-block mt-6">
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Summary
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Remote junior full-stack developer focused on typed Next.js
              frontends, Express APIs, MongoDB data models, authentication and
              deployment. Built and deployed a role-based tuition marketplace
              with Stripe payments and a community library with borrow/return
              workflows. Seeking a full-time remote role; also open to contract
              work and select freelance projects.
            </p>
          </section>

          <section className="print-block mt-6">
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Experience
            </h2>
            <div className="mt-3 grid gap-4">
              {experience.map((item) => (
                <div key={`${item.period}-${item.title}`} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <p className="font-mono text-[0.62rem] text-muted-foreground">
                    {item.period}
                  </p>
                  <div>
                    <p className="text-sm font-semibold">
                      {item.title} · <span className="font-medium text-brand">{item.organization}</span>
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="print-block mt-6">
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Selected projects
            </h2>
            <div className="mt-3 grid gap-4">
              {projects.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold">
                      {project.title}{" "}
                      <span className="font-normal text-muted-foreground">
                        — {project.category}
                      </span>
                    </p>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-[0.7rem] text-muted-foreground hover:text-foreground"
                    >
                      Live demo
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {project.summary}
                  </p>
                  <p className="mt-1 font-mono text-[0.62rem] text-muted-foreground">
                    {project.tech.slice(0, 7).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <section className="print-block">
              <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Skills
              </h2>
              <div className="mt-3 grid gap-2">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <p className="text-xs font-semibold">{group.title}</p>
                    <p className="text-[0.7rem] leading-5 text-muted-foreground">
                      {group.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid gap-6">
              <section className="print-block">
                <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Education & training
                </h2>
                <div className="mt-3 grid gap-3">
                  {education.map((item) => (
                    <div key={item.title}>
                      <p className="text-xs font-semibold">{item.title}</p>
                      <p className="text-[0.7rem] text-muted-foreground">
                        {item.organization} · {item.period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="print-block">
                <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Languages & availability
                </h2>
                <p className="mt-2 text-[0.7rem] leading-5 text-muted-foreground">
                  {languages.map((language) => `${language.name} (${language.level})`).join(" · ")}
                </p>
                <p className="mt-1 text-[0.7rem] leading-5 text-muted-foreground">
                  Remote, UTC+6. Overlap with EU afternoons and US East
                  mornings. Reply time under 24 hours.
                </p>
              </section>
            </div>
          </div>

          <section className="print-block mt-6 border-t border-border pt-5">
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Role preferences
            </h2>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {targetRoles.join(" · ")}
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Remote full-time preferred; open to contract work and select
              freelance projects.
            </p>
          </section>

          <footer className="mt-6 border-t border-border pt-4 text-[0.65rem] text-muted-foreground">
            <p>
              References available on request. Full case studies at{" "}
              <Link href="/projects" className="underline underline-offset-2">
                {siteConfig.url.replace(/^https?:\/\//, "")}/projects
              </Link>
              .
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
