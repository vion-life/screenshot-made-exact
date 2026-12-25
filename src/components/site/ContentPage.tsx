import type { ReactNode } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Page } from "@/content/pages";
import { useT, type Lang } from "@/lib/i18n";

import { PageHero, SectionHead, container } from "./parts";

export function ContentPage({ pages, heroExtra, children }: { pages: Record<Lang, Page>; heroExtra?: ReactNode; children?: ReactNode }) {
  const { f, lang } = useT();
  const page = pages[lang];
  return (
    <>
      <PageHero title={page.title} lead={page.lead}>
        {heroExtra ? <div className="mt-10">{heroExtra}</div> : null}
      </PageHero>
      {page.sections.map((section, i) => {
        const withValues = section.items.some((item) => item.v);
        const cols = withValues ? "sm:grid-cols-2 lg:grid-cols-4" : section.items.length === 1 ? "" : section.items.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2";
        return (
          <section key={section.title} className={i % 2 === 1 ? "bg-secondary" : ""}>
            <div className={`${container} py-16 sm:py-20`}>
              <SectionHead title={section.title} {...(section.lead ? { lead: section.lead } : {})} />
              {section.kind === "faq" ? (
                <Accordion type="single" collapsible className="mt-8 max-w-3xl">
                  {section.items.map((item) => (
                    <AccordionItem key={item.t} value={item.t}>
                      <AccordionTrigger className="text-left text-lg font-semibold">{item.t}</AccordionTrigger>
                      <AccordionContent className="text-base text-muted-foreground">{f(item.d)}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className={`mt-10 grid gap-5 ${cols}`}>
                  {section.items.map((item, n) => (
                    <div key={item.t} className="rounded-2xl border bg-card p-6">
                      {section.kind === "steps" ? (
                        <span className="font-display text-sm font-semibold text-brand">{String(n + 1).padStart(2, "0")}</span>
                      ) : null}
                      {item.v ? (
                        <>
                          <p className="text-sm font-medium text-muted-foreground">{item.t}</p>
                          <p className="mt-2 font-display text-3xl font-semibold">{item.v}</p>
                        </>
                      ) : (
                        <h3 className={`text-lg font-semibold ${section.kind === "steps" ? "mt-3" : ""}`}>{item.t}</h3>
                      )}
                      <p className="mt-2 text-muted-foreground">{f(item.d)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
      {children}
    </>
  );
}
