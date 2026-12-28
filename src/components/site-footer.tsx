import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";

import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { LogoMark } from "@/components/icons";
import { SocialLinks } from "@/components/social-links";

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Notes" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <LogoMark />
              <span className="text-sm font-semibold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
              Full-stack developer building fast, secure web apps with Next.js,
              Node.js, Express and MongoDB. Available for remote work and
              open to full-time roles, contract work and select freelance
              projects.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="status-dot" aria-hidden="true" />
                {siteConfig.availability}
              </span>
            </div>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Navigate
            </h2>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Services
            </h2>
            <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
              {services.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Contact
            </h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              <span className="break-words">{siteConfig.email}</span>
            </a>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Replies within 24 hours.
              <br />
              Chittagong, UTC+6.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js,
            Tailwind CSS, Express and MongoDB.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
