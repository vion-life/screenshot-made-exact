import { Link, createFileRoute } from "@tanstack/react-router";

import rangerImg from "@/assets/vion-community-ranger.jpg.asset.json";
import { Numbered, PageHero, SectionHead, container } from "@/components/site/parts";
import { Button } from "@/components/ui/button";
import { RANGER_FEE_EUR, formatEuro } from "@/lib/fees";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/rangers")({
  head: () => ({
    meta: [
      { title: "Community Rangers | VION" },
      { name: "description", content: "Zet fietsen terug op hun plek in je eigen buurt en verdien een vaste vergoeding per taak als Community Ranger." },
      { property: "og:title", content: "Community Rangers | VION" },
      { property: "og:description", content: "Zet fietsen terug op hun plek in je eigen buurt en verdien een vaste vergoeding per taak als Community Ranger." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Rangers,
});

function Rangers() {
  const { t, f, lang } = useT();
  const r = t.rangers;
  return (
    <>
      <PageHero title={r.title} lead={r.lead}>
        <p className="mt-10 flex items-baseline gap-3">
          <span className="font-display text-6xl font-semibold text-brand sm:text-7xl">
            {formatEuro(RANGER_FEE_EUR, lang)}
          </span>
          <span className="text-lg text-primary-foreground/75">{r.feeLabel}</span>
        </p>
      </PageHero>

      <section className={`${container} py-20`}>
        <SectionHead title={r.stepsTitle} />
        <div className="mt-10">
          <Numbered items={r.steps.map((s) => ({ t: s.t, d: f(s.d) }))} />
        </div>
      </section>

      <section className="bg-secondary">
        <div className={`${container} grid items-center gap-12 py-20 lg:grid-cols-2`}>
          <img
            src={rangerImg.url}
            alt={t.home.rangerAlt}
            width={1536}
            height={1024}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-[2rem] object-cover"
          />
          <div>
            <SectionHead title={r.whyTitle} />
            <ul className="mt-8 space-y-6">
              {r.why.map((w) => (
                <li key={w.t} className="border-l-2 border-brand pl-5">
                  <h3 className="text-lg font-semibold">{w.t}</h3>
                  <p className="mt-1 text-muted-foreground">{w.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${container} py-20`}>
        <div className="rounded-[2rem] bg-forest px-7 py-12 text-forest-foreground sm:px-12">
          <p className="max-w-xl text-lg opacity-80">{r.note}</p>
          <Button asChild size="xl" variant="brand" className="mt-6">
            <Link to="/signup" search={{ kind: "ranger" }}>{r.cta}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
