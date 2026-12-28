import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Mail, MessageCircle } from "lucide-react";

import { siteConfig, whatsappHref } from "@/content/site";

export function ContactCta() {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-12 text-background sm:px-10 sm:py-16 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-brand/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-background/60">
                08 — Contact
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                Hiring for a team — or planning a project?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-background/70 sm:text-base">
                I&apos;m looking for a remote junior full-stack role and also
                take on select projects. Share the role or product, and I&apos;ll
                reply within 24 hours with a clear next step.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/contact"
                className="btn btn-primary w-full sm:w-auto"
              >
                <BriefcaseBusiness aria-hidden="true" />
                Discuss a role or project
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn w-full border border-background/20 bg-transparent text-background hover:bg-background/10 sm:w-auto"
              >
                <Mail aria-hidden="true" />
                {siteConfig.email}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center justify-center gap-1.5 text-xs text-background/60 transition-colors hover:text-background"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                Or message on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-background/15 pt-5 text-[0.7rem] text-background/60">
            <span>Replies within 24 hours</span>
            <span>{siteConfig.location.split(",")[0]} · {siteConfig.timezone}</span>
            <span>Remote-friendly</span>
            <span>NDA-friendly</span>
          </div>
        </div>
      </div>
    </section>
  );
}
