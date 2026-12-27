import { Link } from "@tanstack/react-router";

import { useT } from "@/lib/i18n";
import { LINKS } from "@/lib/links";

import { NAV } from "./Header";
import { Logo } from "./Logo";
import { StoreBadges } from "./StoreBadges";
import { container } from "./parts";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  const { t, x, m, s } = useT();
  const labels = { ...t.nav, ...m.nav };
  const pick = (keys: readonly (typeof NAV)[number]["key"][]) =>
    NAV.filter((item) => keys.includes(item.key)).map((item) => ({ to: item.to, label: labels[item.key] }));
  const groups = [
    { title: m.foot.riders, links: pick(["how", "pricing", "app", "help"]) },
    { title: m.foot.partners, links: [...pick(["rangers", "cities", "tech"]), { to: "/about" as const, label: t.nav.about }, { to: "/signup" as const, label: s.nav }] },
  ];
  const linkClass = "text-primary-foreground/75 transition-colors hover:text-primary-foreground";
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_1fr_1fr_1.1fr]`}>
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-xs text-primary-foreground/75">{t.footer.tagline}</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
            {t.footer.contact}
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${LINKS.email}`} className={linkClass}>
                {LINKS.email}
              </a>
            </li>
            <li>
              <a href={LINKS.website} target="_blank" rel="noreferrer" className={linkClass}>
                www.vion.systems
              </a>
            </li>
            <li>
              {LINKS.instagram ? (
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <InstagramIcon /> Instagram
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-primary-foreground/55">
                  <InstagramIcon /> Instagram · {x.soon}
                </span>
              )}
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
            {x.appTitle}
          </h2>
          <p className="mb-4 mt-4 text-primary-foreground/75">{x.appLead}</p>
          <StoreBadges />
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className={`${container} flex flex-col gap-2 py-6 text-sm text-primary-foreground/60 sm:flex-row sm:justify-between`}>
          <p>© 2026 VION · Brussels, Europe</p>
          <p>{t.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
