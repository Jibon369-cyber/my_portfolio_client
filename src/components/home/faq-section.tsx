import { Plus } from "lucide-react";

import { faqs } from "@/content/faqs";
import { SectionHeading } from "@/components/section-heading";

export function FaqSection() {
  return (
    <section className="section border-b border-border">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="07 — FAQ"
            title="The questions clients usually ask."
            description="If yours is not here, send it over. I answer directly, even when the answer is “this is not a good fit”."
          />
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-border rounded-2xl border border-border bg-card">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium transition-colors hover:bg-muted/50 sm:px-6 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform duration-200 group-open:rotate-45 group-open:border-brand/40 group-open:text-brand">
                    <Plus className="size-3.5" aria-hidden="true" />
                  </span>
                </summary>
                <div className="px-5 pb-5 text-sm leading-6 text-muted-foreground sm:px-6">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
