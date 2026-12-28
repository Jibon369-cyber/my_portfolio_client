import {
  Database,
  LayoutTemplate,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

import { currentlyLearning, skillGroups } from "@/content/skills";
import { SectionHeading } from "@/components/section-heading";

const iconMap = {
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
  auth: ShieldCheck,
  tools: Wrench,
} as const;

export function SkillsSection() {
  return (
    <section id="skills" className="section border-b border-border bg-card/30">
      <div className="container-page">
        <SectionHeading
          eyebrow="02 — Skills"
          title="The stack I use to take a feature from idea to production."
          description="No percentage bars. These are the tools I have shipped with, the ones I reach for first, and the areas I am actively deepening."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon];
            return (
              <article
                key={group.title}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {group.items.length} tools
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                  {group.blurb}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}

          <aside className="flex h-full flex-col justify-between rounded-2xl border border-brand/25 bg-brand-soft p-5">
            <div>
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">
                Currently learning
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                Deliberate practice, not a longer badge list.
              </p>
              <ul className="mt-4 grid gap-2 text-sm">
                {currentlyLearning.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 border-t border-brand/20 pt-4 text-[0.7rem] leading-5 text-muted-foreground">
              If a project needs something outside this list, I say so early and
              learn it in the open.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
