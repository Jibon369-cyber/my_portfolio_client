import {
  BriefcaseBusiness,
  GraduationCap,
  Languages,
} from "lucide-react";

import {
  education,
  experience,
  languages,
  targetRoles,
} from "@/content/experience";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/content/site";

export function ExperienceSection() {
  return (
    <section id="experience" className="section border-b border-border bg-card/30">
      <div className="container-page">
        <SectionHeading
          eyebrow="06 — Experience & education"
          title="Ready to contribute to a product team."
          description="I am early in my career and direct about that. I bring deployed, working projects, end-to-end feature ownership, clear async communication, and a willingness to learn through code review."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ol className="relative grid gap-8 border-l border-border pl-6">
              {experience.map((item) => (
                <li key={`${item.period}-${item.title}`} className="relative">
                  <span
                    className="absolute -left-[1.72rem] top-1.5 size-2.5 rounded-full border-2 border-background bg-brand"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-brand">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <GraduationCap className="size-4 text-brand" aria-hidden="true" />
                Education & training
              </h3>
              <div className="mt-4 grid gap-4">
                {education.map((item) => (
                  <div
                    key={item.title}
                    className="border-t border-border pt-4 first:border-t-0 first:pt-0"
                  >
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
                      {item.period}
                    </p>
                    <p className="mt-1 text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Languages className="size-4 text-brand" aria-hidden="true" />
                Languages
              </h3>
              <ul className="mt-3 grid gap-2 text-sm">
                {languages.map((language) => (
                  <li
                    key={language.name}
                    className="flex items-center justify-between gap-3"
                  >
                    <span>{language.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {language.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-2xl border border-brand/25 bg-brand-soft p-5">
              <div className="flex items-start gap-3">
                <BriefcaseBusiness
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold">For hiring teams</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {siteConfig.jobSearch}
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-brand/15 pt-3 font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Target roles
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {targetRoles.map((role) => (
                  <li key={role} className="tag">
                    {role}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={siteConfig.resumePath}
                  download
                  className="btn btn-primary btn-sm"
                >
                  Download resume
                </a>
                <a
                  href={siteConfig.socials.linkedin.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-outline btn-sm"
                >
                  LinkedIn
                </a>
                <a
                  href={siteConfig.socials.github.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-outline btn-sm"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
