import { createFileRoute } from "@tanstack/react-router";

import { PageHero, SectionHead, container } from "@/components/site/parts";
import { serviceFee, formatEuro } from "@/lib/fees";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Tarieven | VION" },
      { name: "description", content: "Betaal met Wero zonder servicekost. Met beste-prijsgarantie, sociale tarieven en je bestaande abonnementen in één app." },
      { property: "og:title", content: "Tarieven | VION" },
      { property: "og:description", content: "Betaal met Wero zonder servicekost. Met beste-prijsgarantie, sociale tarieven en je bestaande abonnementen in één app." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  const { t, lang } = useT();
  const p = t.pricing;
  const methods = [
    { ...p.wero, fee: serviceFee("wero"), best: true },
    { ...p.card, fee: serviceFee("card"), best: false },
  ];
  return (
    <>
      <PageHero title={p.title} lead={p.lead} />

      <section className={`${container} py-20`}>
        <SectionHead title={p.payTitle} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {methods.map((m) => (
            <article
              key={m.t}
              className={`rounded-3xl border p-8 ${m.best ? "border-transparent bg-primary text-primary-foreground" : "bg-card"}`}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold">{m.t}</h3>
                {m.best ? (
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">
                    {p.recommended}
                  </span>
                ) : null}
              </div>
              <p className="mt-8 font-display text-6xl font-semibold">{formatEuro(m.fee, lang)}</p>
              <p className="mt-2 text-sm opacity-70">{p.perRide}</p>
              <p className="mt-6 opacity-80">{m.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className={`${container} grid gap-5 py-20 md:grid-cols-3`}>
          {p.perks.map((perk) => (
            <div key={perk.t} className="rounded-2xl border bg-card p-6">
              <h3 className="text-lg font-semibold">{perk.t}</h3>
              <p className="mt-2 text-muted-foreground">{perk.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${container} py-20`}>
        <div className="rounded-3xl border border-dashed p-8 sm:p-10">
          <h2 className="text-2xl font-semibold">{p.ratesTitle}</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{p.ratesText}</p>
        </div>
      </section>
    </>
  );
}
