import Image from "next/image";
import {
  CalendarDays,
  Check,
  Globe,
  Languages,
  MapPin,
  Timer,
} from "lucide-react";

import {
  availabilityFacts,
  siteConfig,
  workPrinciples,
} from "@/content/site";
import { SectionHeading } from "@/components/section-heading";

const factIcons = [MapPin, Globe, Timer, CalendarDays, Languages, Check];

export function AboutSection() {
  return (
    <section id="about" className="section border-b border-border">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="01 — About"
            title="Remote-ready, async-first, and honest about scope."
          />

          <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted shadow-[0_24px_60px_-40px_rgba(0,0,0,0.55)]">
            <Image
              src="/about image.png"
              alt="Al Amin Hossain Jibon working on a laptop"
              fill
              sizes="(min-width: 1280px) 360px, (min-width: 1024px) 30vw, 90vw"
              className="object-cover object-center"
            />
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-card p-5">
            <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Currently
            </p>
            <ul className="mt-3 grid gap-2.5 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                Polishing MentorLagbe&apos;s payment and admin flows.
              </li>
              <li className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                Writing about auth, MongoDB schemas and web performance.
              </li>
              <li className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                Open to a remote junior/mid full-stack role.
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="text-xl leading-9 tracking-[-0.015em] sm:text-[1.35rem] sm:leading-10">
            I&apos;m Al Amin — a full-stack developer in Chittagong, Bangladesh. I
            build production-style web apps end to end: responsive React
            interfaces, typed Next.js applications, Express APIs, MongoDB data
            models, and authentication that holds up.
          </p>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            Recent work includes <strong className="font-medium text-foreground">MentorLagbe</strong>,
            a tuition marketplace with student, tutor and admin dashboards plus
            Stripe payments, and <strong className="font-medium text-foreground">BookNook</strong>,
            a community library with borrowing workflows. I&apos;m looking for a
            remote junior full-stack role, with select freelance projects as a
            secondary option. I work async-first, write clear updates, and
            respect deadlines.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {workPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="rounded-xl border border-border bg-card p-4"
              >
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {principle.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {availabilityFacts.map((fact, index) => {
              const Icon = factIcons[index] ?? Check;
              return (
                <div key={fact.label} className="bg-card p-4">
                  <dt className="flex items-center gap-1.5 font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium">{fact.value}</dd>
                </div>
              );
            })}
          </dl>

          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            Prefer email?{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-foreground underline decoration-brand/50 underline-offset-4 hover:decoration-brand"
            >
              {siteConfig.email}
            </a>
            . I usually reply the same day.
          </p>
        </div>
      </div>
    </section>
  );
}
