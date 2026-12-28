import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import type { Project } from "@/content/projects";
import { GitHubIcon } from "@/components/icons";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const repo = project.repos[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.5)]">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-muted"
        aria-label={`Read the ${project.title} case study`}
      >
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          priority={priority}
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[0.65rem] font-medium text-white backdrop-blur">
            {project.category}
          </span>
          <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[0.65rem] font-medium text-white backdrop-blur">
            {project.year}
          </span>
        </div>
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[0.7rem] font-semibold text-neutral-900 opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
          Case study
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-brand"
            >
              {project.title}
            </Link>
          </h3>
          <span className="mt-1 shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
            {project.timeline}
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
          {project.tech.slice(0, 5).map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
          {project.tech.length > 5 ? (
            <li className="tag">+{project.tech.length - 5}</li>
          ) : null}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs font-medium">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-brand"
          >
            Case study
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            Live demo
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
          {repo ? (
            <a
              href={repo.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <GitHubIcon className="size-3.5" />
              Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
