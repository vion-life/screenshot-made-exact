import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail } from "lucide-react";

import { Ecosystem } from "@/components/site/Ecosystem";
import { Numbered, PageHero, SectionHead, container } from "@/components/site/parts";
import { useT } from "@/lib/i18n";
import { LINKS } from "@/lib/links";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Over VION | Contact en samenwerkingen" },
      { name: "description", content: "VION bouwt aan een klimaatneutrale, veilige en bereikbare stad met Europese technologie en lokaal vakmanschap." },
      { property: "og:title", content: "Over VION | Contact en samenwerkingen" },
      { property: "og:description", content: "VION bouwt aan een klimaatneutrale, veilige en bereikbare stad met Europese technologie en lokaal vakmanschap." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useT();
  const a = t.about;
  return (
    <>
      <PageHero title={a.title} lead={a.lead} />

      <section className={`${container} py-20`}>
        <Numbered items={a.pillars} />
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className={`${container} grid gap-10 py-20 md:grid-cols-3`}>
          {a.blocks.map((b) => (
            <div key={b.t} className="border-t border-forest-foreground/25 pt-6">
              <h2 className="text-xl font-semibold">{b.t}</h2>
              <p className="mt-3 opacity-75">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <Ecosystem />

      <section id="contact" className={`${container} py-20`}>
        <SectionHead title={a.contactTitle} lead={a.contactText} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <a
            href={`mailto:${LINKS.email}`}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-3xl border bg-card p-7 transition-colors hover:border-foreground"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-accent">
              <Mail className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted-foreground">{a.emailLabel}</span>
              <span className="block truncate font-display text-xl font-semibold">{LINKS.email}</span>
            </span>
          </a>
          <a
            href={LINKS.website}
            target="_blank"
            rel="noreferrer"
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-3xl border bg-card p-7 transition-colors hover:border-foreground"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-accent">
              <Globe className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted-foreground">{a.webLabel}</span>
              <span className="block truncate font-display text-xl font-semibold">www.vion.systems</span>
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
