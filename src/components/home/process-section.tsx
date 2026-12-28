import { processSteps } from "@/content/services";
import { remoteTools } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";

export function ProcessSection() {
  return (
    <section className="section border-b border-border">
      <div className="container-page">
        <SectionHeading
          eyebrow="05 — How I work"
          title="A small, predictable process — so remote work does not feel remote."
          description="You always know what is happening, what is next, and what needs a decision from you."
        />

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <li
              key={step.number}
              className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-5"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background font-mono text-[0.7rem] font-medium text-muted-foreground">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                {step.body}
              </p>
              {index < processSteps.length - 1 ? (
                <span
                  className="absolute -right-2.5 top-9 hidden size-5 items-center justify-center rounded-full border border-border bg-background text-muted-foreground lg:flex"
                  aria-hidden="true"
                >
                  <span className="size-1 rounded-full bg-brand" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Tools I already use
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {remoteTools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <p className="max-w-xs text-xs leading-5 text-muted-foreground">
            Prefer a different tracker or chat tool? I adapt to your team&apos;s
            workflow, not the other way around.
          </p>
        </div>
      </div>
    </section>
  );
}
