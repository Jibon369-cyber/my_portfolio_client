import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

import { siteConfig, whatsappHref } from "@/content/site";
import { ContactForm } from "@/components/contact-form";
import { AvailabilityBadge, SocialLinks } from "@/components/social-links";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Al Amin Hossain Jibon about a remote junior full-stack role or a project. Email directly, message on WhatsApp, or use the contact form. Replies within 24 hours.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  {
    title: "You send the context",
    body: "The goal, the users, the deadline and anything already built. A two-line brief is enough to start.",
  },
  {
    title: "I reply within 24 hours",
    body: "With questions, a rough scope and whether I am the right fit. If I am not, I say so.",
  },
  {
    title: "We agree on the next step",
    body: "A role conversation, interview, paid trial task, or project scope—whichever fits your inquiry.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0 grid-bg opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="container-page relative py-14 sm:py-20">
          <AvailabilityBadge />
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            Let&apos;s talk about a role or a project.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            I&apos;m seeking a remote junior full-stack role and remain open to
            select freelance work. Recruiters, hiring managers and clients are
            all welcome to get in touch. I reply within 24 hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <div className="grid gap-4">
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Direct contact
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-background p-3.5 transition-colors hover:border-brand/40"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">
                      Email
                    </span>
                    <span className="block truncate text-sm font-medium">
                      {siteConfig.email}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-background p-3.5 transition-colors hover:border-brand/40"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-foreground">
                      WhatsApp
                    </span>
                    <span className="block text-sm font-medium">
                      Message me directly
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>

                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">
                    Or find me on:
                  </p>
                  <SocialLinks showLabels className="mt-2" />
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Availability
                </p>
                <dl className="mt-3 grid gap-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-2 text-muted-foreground">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      Location
                    </dt>
                    <dd className="font-medium">{siteConfig.location}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-2 text-muted-foreground">
                      <Clock className="size-3.5" aria-hidden="true" />
                      Time zone
                    </dt>
                    <dd className="font-medium">{siteConfig.timezone}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-2 text-muted-foreground">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      Working hours
                    </dt>
                    <dd className="font-medium">10:00–19:00, Sun–Thu</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-2 text-muted-foreground">
                      <Clock className="size-3.5" aria-hidden="true" />
                      Reply time
                    </dt>
                    <dd className="font-medium">Within 24 hours</dd>
                  </div>
                </dl>
                <p className="mt-3 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">
                  Overlap: European afternoons and US East Coast mornings
                  (evening in Chittagong). Happy to take calls outside the block
                  when needed.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  What happens next
                </p>
                <ol className="mt-4 grid gap-4">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-[0.62rem] text-muted-foreground">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{step.title}</p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-brand/25 bg-brand-soft p-5">
                <p className="text-sm font-semibold">Prefer a call?</p>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                  Send a short email with a couple of time windows and I will
                  send a calendar link. No Calendly wall before we know it is a
                  fit.
                </p>
                <Link
                  href={`mailto:${siteConfig.email}?subject=Intro%20call`}
                  className="link-arrow mt-3 text-xs"
                >
                  Request an intro call
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
