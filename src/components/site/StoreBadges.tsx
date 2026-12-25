import { Apple, Play } from "lucide-react";
import type { ReactNode } from "react";

import { useT } from "@/lib/i18n";
import { LINKS } from "@/lib/links";

function Badge({ url, icon, prefix, name, soon }: { url: string | null; icon: ReactNode; prefix: string; name: string; soon: string }) {
  const body = (
    <>
      {icon}
      <span className="text-left leading-tight">
        <span className="block text-[0.65rem] opacity-70">{url ? prefix : soon}</span>
        <span className="block font-display text-base font-semibold">{name}</span>
      </span>
    </>
  );
  const base =
    "inline-flex h-14 min-w-44 items-center gap-3 rounded-xl border border-primary-foreground/25 bg-foreground px-4 text-primary-foreground";
  return url ? (
    <a href={url} target="_blank" rel="noreferrer" className={`${base} transition-colors hover:border-brand`}>
      {body}
    </a>
  ) : (
    <div className={`${base} opacity-70`} aria-disabled="true">
      {body}
    </div>
  );
}

export function StoreBadges() {
  const { x } = useT();
  return (
    <div className="flex flex-wrap gap-3">
      <Badge url={LINKS.appStore} icon={<Apple className="size-7" />} prefix={x.applePrefix} name="App Store" soon={x.soon} />
      <Badge url={LINKS.googlePlay} icon={<Play className="size-6" />} prefix={x.googlePrefix} name="Google Play" soon={x.soon} />
    </div>
  );
}
