import { createFileRoute } from "@tanstack/react-router";
import { PhoneCall } from "lucide-react";

import { CornerDrawing, DockRow, RelocationTimeline } from "@/components/site/HubVisuals";
import { Numbered, PageHero, SectionHead, container } from "@/components/site/parts";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "Hoe het werkt | VION" },
      { name: "description", content: "Van hub tot hub in vijf stappen: zoek een hub, raak je fiets aan, fiets en zet hem terug. Zo werkt VION." },
      { property: "og:title", content: "Hoe het werkt | VION" },
      { property: "og:description", content: "Van hub tot hub in vijf stappen: zoek een hub, raak je fiets aan, fiets en zet hem terug. Zo werkt VION." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HowItWorks,
});

function HowItWorks() {
  const { t, f } = useT();
  const h = t.how;
  return (
    <>
      <PageHero title={h.title} lead={h.lead} />

      <section className={`${container} py-20`}>
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {h.steps.map((s, i) => (
            <li key={s.t} className="border-t-2 border-foreground pt-5">
              <span className="font-display text-4xl font-semibold text-brand">{i + 1}</span>
              <h2 className="mt-3 text-lg font-semibold">{s.t}</h2>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-secondary">
        <div className={`${container} py-20`}>
          <SectionHead title={h.bikeTitle} lead={h.bikeLead} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {h.specs.map((s) => (
              <div key={s.l} className="rounded-2xl border bg-card p-6">
                <p className="text-sm font-medium text-muted-foreground">{s.l}</p>
                <p className="mt-2 font-display text-3xl font-semibold">{s.v}</p>
                <p className="mt-3 text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-20`}>
        <SectionHead title={h.phasesTitle} lead={h.phasesLead} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {h.phases.map((p, i) => (
            <article key={p.t} className="rounded-3xl bg-forest p-8 text-forest-foreground">
              <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">{p.tag}</span>
              <h3 className="mt-6 text-2xl font-semibold">{p.t}</h3>
              <p className="mt-3 opacity-75">{p.d}</p>
              <DockRow cargo={i === 0 ? 0 : 1} ebikes={i === 0 ? 4 : 2} />
            </article>
          ))}
        </div>
        <div className="mt-5">
          <CornerDrawing />
        </div>
      </section>

      <section className="bg-secondary">
        <div className={`${container} py-20`}>
          <SectionHead title={h.leftTitle} lead={h.leftLead} />
          <div className="mt-12 rounded-3xl border bg-card p-6 sm:p-8">
            <RelocationTimeline />
          </div>
          <div className="mt-5">
            <Numbered items={h.left.map((l) => ({ t: l.t, d: f(l.d) }))} />
          </div>
        </div>
      </section>

      <section className={`${container} py-20`}>
        <div className="grid grid-cols-1 gap-6 rounded-3xl border bg-card p-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-10">
          <span className="grid size-14 place-items-center rounded-2xl bg-accent">
            <PhoneCall className="size-6" />
          </span>
          <div>
            <h2 className="text-2xl font-semibold">{h.offlineTitle}</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{h.offlineText}</p>
          </div>
        </div>
      </section>
    </>
  );
}
