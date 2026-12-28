import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  Check,
  KeyRound,
  LayoutTemplate,
  Server,
} from "lucide-react";

import { services } from "@/content/services";
import { SectionHeading } from "@/components/section-heading";

const iconMap = {
  app: AppWindow,
  landing: LayoutTemplate,
  api: Server,
  auth: KeyRound,
} as const;

export function ServicesSection() {
  return (
    <section id="services" className="section border-b border-border bg-card/30">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 — How I can contribute"
          title="From joining a product team to shipping focused features."
          description="I’m seeking a remote full-time role and also work with founders and small teams on focused product builds."
          action={{ href: "/contact", label: "Discuss a role or project" }}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.title}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/20 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
                    0{index + 1} / {service.timeline}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-4 grid gap-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-medium text-foreground transition-colors hover:text-brand"
                >
                  Discuss this work
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Not sure which one fits?{" "}
          <Link
            href="/contact"
            className="font-medium text-foreground underline decoration-brand/50 underline-offset-4 hover:decoration-brand"
          >
            Send a two-line brief
          </Link>{" "}
          and I&apos;ll tell you honestly what I would do.
        </p>
      </div>
    </section>
  );
}
