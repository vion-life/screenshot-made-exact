import here from "@/assets/partner-here.png.asset.json";
import innkr from "@/assets/partner-innkr.png.asset.json";
import trackap from "@/assets/partner-trackap.png.asset.json";
import { useT } from "@/lib/i18n";

import { SectionHead, container } from "./parts";

const logos = { innkr: innkr.url, trackap: trackap.url, here: here.url };

export function Ecosystem() {
  const { x } = useT();
  return (
    <section className="bg-secondary">
      <div className={`${container} py-20 sm:py-24`}>
        <SectionHead title={x.ecoTitle} lead={`${x.ecoLead} ${x.ecoNote}`} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {x.groups.map((group) => (
            <div key={group.level} className="rounded-2xl border bg-card p-6">
              <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                {group.level}
              </h3>
              <ul className="mt-5 space-y-6">
                {group.items.map((item) => (
                  <li key={item.name}>
                    {item.logo ? (
                      <img src={logos[item.logo]} alt={item.name} loading="lazy" className="mb-2 h-9 w-auto rounded-md" />
                    ) : null}
                    <p className="font-display text-lg font-semibold">{item.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.d}</p>
                    <span
                      className={`mt-3 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                        item.status === "partner" ? "bg-brand text-brand-foreground" : "border text-muted-foreground"
                      }`}
                    >
                      {x.statuses[item.status]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
