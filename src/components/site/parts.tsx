import type { ReactNode } from "react";

import { LINKS } from "@/lib/links";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function mailto(subject: string) {
  return `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}`;
}

export function PageHero({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className={`${container} py-16 sm:py-24`}>
        <div className="mb-6 h-1 w-14 rounded-full bg-brand" />
        <h1 className="max-w-3xl text-4xl font-semibold sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-primary-foreground/75 sm:text-xl">{lead}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ title, lead, light = false }: { title: string; lead?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
      {lead ? (
        <p className={`mt-4 text-lg ${light ? "opacity-75" : "text-muted-foreground"}`}>{lead}</p>
      ) : null}
    </div>
  );
}

export function Numbered({ items }: { items: { t: string; d: string }[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.t} className="rounded-2xl border bg-card p-6">
          <span className="font-display text-sm font-semibold text-muted-foreground">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-semibold">{item.t}</h3>
          <p className="mt-2 text-muted-foreground">{item.d}</p>
        </li>
      ))}
    </ol>
  );
}
