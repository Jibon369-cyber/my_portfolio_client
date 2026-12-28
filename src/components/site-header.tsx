"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";

import { navLinks, siteConfig } from "@/content/site";
import { LogoMark } from "@/components/icons";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function isActive(href: string) {
    const base = href.split("#")[0];
    if (!base || base === "/") return false;
    return pathname === base || pathname.startsWith(`${base}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl"
          aria-label={`${siteConfig.name} — home`}
          onClick={() => setOpen(false)}
        >
          <LogoMark />
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">
              {siteConfig.shortName}
            </span>
            <span className="hidden text-[0.65rem] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:block">
              Full-stack developer
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                isActive(link.href)
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            className="btn btn-solid btn-sm hidden sm:inline-flex"
          >
            Hire me
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-muted md:hidden"
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`absolute inset-x-0 top-full border-b border-border bg-background/98 shadow-xl backdrop-blur-xl md:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="container-page py-5">
          <nav aria-label="Mobile" className="grid gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-3 py-3 text-[0.95rem] ${
                  isActive(link.href)
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                }`}
              >
                {link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="mt-4 grid gap-2 border-t border-border pt-4">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Start a project
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.resumePath}
              download
              className="btn btn-outline w-full"
            >
              Download resume
              <Download aria-hidden="true" />
            </a>
          </div>

          <SocialLinks showLabels className="mt-4" />
        </div>
      </div>
    </header>
  );
}
