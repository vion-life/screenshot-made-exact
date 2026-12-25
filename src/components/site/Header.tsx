import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { LANGS, useLang, useT } from "@/lib/i18n";

import { Logo } from "./Logo";
import { container, mailto } from "./parts";

export const NAV = [
  { to: "/how-it-works", key: "how" },
  { to: "/pricing", key: "pricing" },
  { to: "/app", key: "app" },
  { to: "/technology", key: "tech" },
  { to: "/rangers", key: "rangers" },
  { to: "/cities", key: "cities" },
  { to: "/help", key: "help" },
] as const;

function LangSwitch() {
  const { lang, setLang } = useLang();
  const { t } = useT();
  return (
    <div role="group" aria-label={t.nav.language} className="flex rounded-full border bg-card p-0.5">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
            lang === code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t, m } = useT();
  const labels = { ...t.nav, ...m.nav };
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link to="/" aria-label="VION" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {labels[item.key]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch />
          <Button asChild variant="brand" className="hidden rounded-full sm:inline-flex">
            <a href={mailto(t.mailSubject)}>{t.nav.cta}</a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open ? (
        <nav className={`${container} flex flex-col gap-1 border-t py-3 xl:hidden`}>
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 font-medium hover:bg-accent"
            >
              {labels[item.key]}
            </Link>
          ))}
          <a href={mailto(t.mailSubject)} className="rounded-lg px-2 py-2.5 font-medium hover:bg-accent sm:hidden">
            {t.nav.cta}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
