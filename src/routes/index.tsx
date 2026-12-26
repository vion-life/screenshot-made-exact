import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, BadgePercent, Bike, EyeOff, Globe, Hand, Landmark, Lock, Navigation, Package,
  ParkingCircle, PhoneCall, Siren, Ticket, Wallet, Footprints, Smartphone, Route as RouteIcon, CircleHelp, Euro,
} from "lucide-react";

import cargo from "@/assets/vion-cargobike.jpg.asset.json";
import hero from "@/assets/vion-hub.jpg.asset.json";
import ranger from "@/assets/vion-community-ranger.jpg.asset.json";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { help } from "@/content/help";
import { PROVISIONAL, formatEuro } from "@/lib/fees";
import { Ecosystem } from "@/components/site/Ecosystem";
import { StoreBadges } from "@/components/site/StoreBadges";
import { SectionHead, container, mailto } from "@/components/site/parts";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";

const title = "VION | De stad, weer in beweging";
const description =
  "E-bikes en bakfietsen in vaste hubs op de hoek van je straat. Deelfietsen tegen sociale tarieven, een vaste plek voor je eigen fiets en één app voor alles.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const wayIcons = [Bike, Lock, Package];
const hubIcons = [ParkingCircle, Landmark, Footprints];
const appIcons = [BadgePercent, Ticket, Hand, Wallet, Navigation, PhoneCall];
const safeIcons = [EyeOff, Siren, Globe];

function Index() {
  const { t, f, m, lang } = useT();
  const h = t.home;
  const steps = [0, 2, 4].flatMap((i) => t.how.steps[i] ?? []);
  const plans = m.plans.slice(0, 3);
  const faq = help[lang].sections[0];
  const more = "inline-flex items-center gap-2 font-medium underline decoration-brand decoration-2 underline-offset-4 hover:text-foreground/70";
  const tiles = [
    { to: "/how-it-works", label: t.nav.how, Icon: RouteIcon },
    { to: "/pricing", label: t.nav.pricing, Icon: Euro },
    { to: "/app", label: "VION Maps", Icon: Smartphone },
    { to: "/help", label: m.nav.help, Icon: CircleHelp },
  ] as const;
  return (
    <>
      <section className={`${container} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]`}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium">
            <span className="size-2 rounded-full bg-brand" />
            {h.badge}
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] sm:text-7xl">{h.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">{h.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="xl">
              <Link to="/how-it-works">
                {h.cta1} <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link to="/rangers">{h.cta2}</Link>
            </Button>
          </div>
        </div>
        <img
          src={hero.url}
          alt={h.heroAlt}
          width={1122}
          height={1402}
          fetchPriority="high"
          className="aspect-[4/5] max-h-[640px] w-full rounded-[2rem] object-cover"
        />
      </section>

      <nav className={`${container} grid grid-cols-2 gap-3 pb-14 lg:grid-cols-4`}>
        {tiles.map(({ to, label, Icon }) => (
          <Link
            key={to}
            to={to}
            className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-brand sm:p-5"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-accent">
              <Icon className="size-5" />
            </span>
            <span className="truncate font-display font-semibold">{label}</span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </nav>

      <section className={`${container} pb-20`}>
        <SectionHead title={m.home.stepsTitle} lead={m.home.stepsLead} />
        <ol className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="border-t-2 border-foreground pt-5">
              <span className="font-display text-4xl font-semibold text-brand">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
        <Link to="/how-it-works" className={`mt-8 ${more}`}>
          {m.home.stepsLink} <ArrowRight className="size-4" />
        </Link>
      </section>

      <section className="border-y bg-card">
        <dl className={`${container} grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4`}>
          {h.stats.map((s) => (
            <div key={s.l}>
              <dt className="font-display text-3xl font-semibold sm:text-4xl">{f(s.v)}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{s.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${container} py-20 sm:py-24`}>
        <SectionHead title={h.waysTitle} lead={h.waysLead} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {h.ways.map((w, i) => {
            const Icon = wayIcons[i] ?? Bike;
            return (
              <article key={w.t} className="flex flex-col rounded-3xl border bg-card p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent">
                    <Icon className="size-6" />
                  </span>
                  <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">{w.tag}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{w.t}</h3>
                <p className="mt-3 text-muted-foreground">{w.d}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className={`${container} grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2`}>
          <img
            src={cargo.url}
            alt={h.cargoAlt}
            width={1536}
            height={1024}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-[2rem] object-cover"
          />
          <div>
            <SectionHead title={h.hubTitle} lead={h.hubLead} light />
            <ul className="mt-9 space-y-6">
              {h.hubPoints.map((p, i) => {
                const Icon = hubIcons[i] ?? Landmark;
                return (
                  <li key={p.t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="grid size-11 place-items-center rounded-xl bg-forest-foreground/10">
                      <Icon className="size-5 text-brand" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{p.t}</h3>
                      <p className="mt-1 opacity-75">{p.d}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${container} py-20 sm:py-24`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHead title={h.appTitle} lead={h.appLead} />
          <StoreBadges />
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {h.appFeatures.map((a, i) => {
            const Icon = appIcons[i] ?? Navigation;
            return (
              <div key={a.t} className="border-t pt-6">
                <Icon className="size-6" />
                <h3 className="mt-4 text-lg font-semibold">{a.t}</h3>
                <p className="mt-2 text-muted-foreground">{a.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-secondary">
        <div className={`${container} py-20 sm:py-24`}>
          <SectionHead title={m.provTitle} lead={m.provNote} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.key} className="rounded-3xl border bg-card p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <span className="shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {m.provBadge}
                  </span>
                </div>
                <p className="mt-6 font-display text-5xl font-semibold">{formatEuro(PROVISIONAL[plan.key], lang)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{plan.unit}</p>
                <p className="mt-5 text-muted-foreground">{f(plan.d)}</p>
              </article>
            ))}
          </div>
          <Link to="/pricing" className={`mt-8 ${more}`}>
            {m.home.pricesLink} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className={`${container} py-20 sm:py-24`}>
          <SectionHead title={h.safeTitle} lead={h.safeLead} light />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {h.safe.map((s, i) => {
              const Icon = safeIcons[i] ?? Globe;
              return (
                <div key={s.t} className="rounded-3xl border border-primary-foreground/15 p-7">
                  <Icon className="size-6 text-brand" />
                  <h3 className="mt-5 text-xl font-semibold">{s.t}</h3>
                  <p className="mt-2 text-primary-foreground/70">{s.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${container} grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2`}>
        <div>
          <SectionHead title={h.rangerTitle} lead={f(h.rangerLead)} />
          <Button asChild size="xl" className="mt-8">
            <Link to="/rangers">
              {h.rangerCta} <ArrowRight />
            </Link>
          </Button>
        </div>
        <img
          src={ranger.url}
          alt={h.rangerAlt}
          width={1536}
          height={1024}
          loading="lazy"
          className="aspect-[3/2] w-full rounded-[2rem] object-cover"
        />
      </section>

      <Ecosystem />

      {faq ? (
        <section className={`${container} pt-20 sm:pt-24`}>
          <SectionHead title={faq.title} />
          <Accordion type="single" collapsible className="mt-8 max-w-3xl">
            {faq.items.slice(0, 5).map((item) => (
              <AccordionItem key={item.t} value={item.t}>
                <AccordionTrigger className="text-left text-lg font-semibold">{item.t}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f(item.d)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <Link to="/help" className={`mt-8 ${more}`}>
            {m.home.faqLink} <ArrowRight className="size-4" />
          </Link>
        </section>
      ) : null}

      <section className={`${container} py-20 sm:py-24`}>
        <div className="rounded-[2rem] bg-brand px-7 py-14 text-brand-foreground sm:px-14">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-5xl">{h.ctaTitle}</h2>
          <p className="mt-4 max-w-xl text-lg opacity-80">{h.ctaLead}</p>
          <Button asChild size="xl" className="mt-8">
            <a href={mailto(t.mailSubject)}>{t.nav.cta}</a>
          </Button>
        </div>
      </section>
    </>
  );
}
