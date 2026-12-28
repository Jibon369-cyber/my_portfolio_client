import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Head back to the portfolio.",
};

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        404 — Not found
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
        This page took a different route.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
        The link may be old, or the page may have moved. The work and the case
        studies are still here.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          <ArrowLeft aria-hidden="true" />
          Back home
        </Link>
        <Link href="/projects" className="btn btn-outline">
          View projects
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
