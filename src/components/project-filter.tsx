"use client";

import { useState } from "react";

import type { Project, ProjectCategory } from "@/content/projects";
import { projectCategories } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";

type ProjectFilterProps = {
  projects: Project[];
};

export function ProjectFilter({ projects }: ProjectFilterProps) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((project) => project.category === category)
                  .length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-colors ${
                active === category
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/25 hover:text-foreground"
              }`}
            >
              {category}
              <span
                className={`font-mono text-[0.65rem] ${
                  active === category ? "text-background/70" : "text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {filtered.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index === 0}
          />
        ))}
      </div>

      <p className="mt-6 text-xs text-muted-foreground" aria-live="polite">
        Showing {filtered.length} of {projects.length} projects.
      </p>
    </div>
  );
}
