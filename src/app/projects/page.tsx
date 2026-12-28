import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";

import { projects } from "@/content/projects";
import { ProjectFilter } from "@/components/project-filter";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack and frontend projects by Al Amin Hossain Jibon, including a tuition marketplace with Stripe payments, a community library and a Bangla market-price tracker.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0 dot-bg opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="container-page relative py-14 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Selected work</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Projects built to be used, not just displayed.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Four products, two full-stack builds with auth and dashboards,
                and a clear account of what I built, what I would improve and
                what is still missing.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                    Projects
                  </p>
                  <p className="mt-1 text-2xl font-semibold">{projects.length}</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                    Live demos
                  </p>
                  <p className="mt-1 text-2xl font-semibold">
                    {projects.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Layers className="size-4" aria-hidden="true" />
              Filter by the kind of work you need.
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-brand"
            >
              Need something similar?
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ProjectFilter projects={projects} />
        </div>
      </section>

      <section className="section border-t border-border bg-card/30">
        <div className="container-page">
          <SectionHeading
            eyebrow="How to read a case study"
            title="The screenshot is the least interesting part."
            description="Each case study follows the same structure: the problem, my exact role, the features that matter, the stack, the technical problems I hit, and an honest result. If a project is frontend-only, it says so."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Problem first",
                body: "What the app actually solves and who it is for — before any technology names.",
              },
              {
                title: "My role, precisely",
                body: "Solo or team, what I designed, what I coded, and what I did not touch.",
              },
              {
                title: "Real trade-offs",
                body: "The bugs, the schema decisions, and what I would change with more time.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
