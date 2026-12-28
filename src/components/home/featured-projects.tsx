import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";

export function FeaturedProjects() {
  return (
    <section id="work" className="section border-b border-border">
      <div className="container-page">
        <SectionHeading
          eyebrow="03 — Selected work"
          title="Four products. Real trade-offs. Working demos."
          description="Each card opens a case study with the problem, what I personally built, the technical decisions, and the honest result."
          action={{ href: "/projects", label: "All projects" }}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Want the short version?{" "}
            <span className="text-foreground">
              MentorLagbe is the best example of a full-stack build with roles,
              CRUD, auth and payments.
            </span>
          </p>
          <Link
            href="/projects/mentorlagbe"
            className="link-arrow shrink-0 text-sm"
          >
            Read the MentorLagbe case study
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
