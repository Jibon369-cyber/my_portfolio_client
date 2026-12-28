import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";

import headshot from "@/assets/profile/alamin-hossain-jibon.webp";
import { siteConfig } from "@/content/site";
import { SocialLinks, AvailabilityBadge } from "@/components/social-links";

const techStrip = [
  "Next.js",
  "TypeScript",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Better Auth",
  "Stripe",
  "Vercel",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="pointer-events-none absolute inset-0 grid-bg opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 -top-40 size-[34rem] rounded-full bg-brand/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-7">
          <div className="animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-2">
            <AvailabilityBadge />
            <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {siteConfig.name}
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-6 max-w-3xl text-[clamp(2.65rem,6.4vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
            Full-stack developer building{" "}
            <span className="text-brand">fast, secure</span> web apps.
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            I turn product ideas into typed Next.js frontends, Express APIs and
            MongoDB backends — with auth, dashboards and payments that work in
            production.
          </p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-primary">
              View projects
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact me
              <ArrowRight aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.resumePath}
              download
              className="btn btn-ghost px-3"
            >
              Download resume
              <Download aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" />
              {siteConfig.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {siteConfig.timezone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Replies within 24 hours
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border pt-6">
            <SocialLinks />
            <p className="text-xs text-muted-foreground">
              Seeking a remote full-stack role · Open to contract and select freelance work
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[390px]">
            <div
              className="absolute -inset-3 rounded-[2.1rem] border border-brand/25"
              aria-hidden="true"
            />
            <div className="absolute -right-2 -top-2 size-20 rounded-full border border-brand/20 bg-brand/5" aria-hidden="true" />

            <div className="relative overflow-hidden rounded-[1.8rem] border border-border bg-card shadow-[0_35px_80px_-45px_rgba(0,0,0,0.55)]">
              <Image
                src={headshot}
                alt="Portrait of Al Amin Hossain Jibon, full-stack developer"
                priority
                placeholder="blur"
                sizes="(max-width: 768px) 90vw, 390px"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-5 pt-16 text-white">
                <p className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/80">
                  {siteConfig.location} · {siteConfig.timezone}
                </p>
                <p className="mt-1 text-base font-semibold tracking-tight">
                  {siteConfig.name}
                </p>
                <p className="text-xs text-white/70">
                  Full-stack developer · Next.js / Node / MongoDB
                </p>
              </div>
            </div>

            <div className="absolute -left-3 top-10 hidden items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 shadow-lg backdrop-blur sm:flex">
              <span className="status-dot" aria-hidden="true" />
              <span className="text-[0.68rem] font-medium">
                Available now
              </span>
            </div>

            <div className="absolute -right-3 bottom-28 hidden rounded-xl border border-border bg-card/95 px-3 py-2 shadow-lg backdrop-blur sm:block">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                Reply time
              </p>
              <p className="text-xs font-semibold">&lt; 24 hours</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page relative pb-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-border bg-card/60 px-5 py-3.5">
          <span className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Stack
          </span>
          {techStrip.map((tech) => (
            <span
              key={tech}
              className="text-[0.72rem] font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
