import { Bike } from "lucide-react";

import { useT } from "@/lib/i18n";

/** Dock row for a hub: phase 1 = 4 e-bikes, phase 2 = 1 cargo bike + 2 e-bikes. */
export function DockRow({ cargo, ebikes }: { cargo: number; ebikes: number }) {
  const { b } = useT();
  const docks = [...Array.from({ length: cargo }, () => "cargo" as const), ...Array.from({ length: ebikes }, () => "ebike" as const)];
  return (
    <ul className="mt-8 flex gap-2">
      {docks.map((kind, i) => (
        <li
          key={i}
          className={`grid place-items-center gap-2 rounded-2xl border border-forest-foreground/20 px-2 py-4 text-center ${kind === "cargo" ? "flex-[2] bg-brand text-brand-foreground" : "flex-1"}`}
        >
          <Bike className={kind === "cargo" ? "size-8" : "size-6"} aria-hidden />
          <span className="text-xs font-medium">{kind === "cargo" ? b.hub.cargo : b.hub.ebike}</span>
        </li>
      ))}
    </ul>
  );
}

/** Top view of a junction: the hub sits in the no-parking strip at the corner. */
export function CornerDrawing() {
  const { b } = useT();
  const h = b.hub;
  return (
    <div className="grid items-center gap-8 rounded-3xl border bg-card p-6 sm:p-8 md:grid-cols-2">
      <svg viewBox="0 0 400 300" role="img" aria-label={h.drawingAlt} className="w-full rounded-2xl bg-secondary">
        <rect x="0" y="110" width="400" height="80" className="fill-primary" />
        <rect x="160" y="0" width="80" height="300" className="fill-primary" />
        <path d="M0 150H150M250 150H400M200 0V100M200 200V300" className="stroke-primary-foreground/40" strokeWidth="2" strokeDasharray="10 10" fill="none" />
        {[14, 62].map((x) => (
          <rect key={x} x={x} y="170" width="42" height="18" rx="6" className="fill-muted-foreground" />
        ))}
        {[262, 310, 358].map((x) => (
          <rect key={x} x={x} y="112" width="38" height="18" rx="6" className="fill-muted-foreground" />
        ))}
        <path d="M220 262 L40 150 L150 188 Z" className="fill-brand/35 stroke-brand" strokeWidth="1.5" strokeDasharray="5 4" />
        <rect x="110" y="170" width="46" height="18" rx="4" className="fill-brand" />
        {[118, 128, 138, 148].map((x) => (
          <rect key={x} x={x} y="173" width="3" height="12" rx="1.5" className="fill-brand-foreground" />
        ))}
        <rect x="211" y="250" width="18" height="38" rx="6" className="fill-card" />
      </svg>
      <div>
        <h3 className="text-2xl font-semibold">{h.whereTitle}</h3>
        <p className="mt-3 text-muted-foreground">{h.whereLead}</p>
        <ul className="mt-6 space-y-3 text-sm font-medium">
          <li className="flex items-center gap-3"><span className="size-4 shrink-0 rounded bg-brand" />{h.legend.hub}</li>
          <li className="flex items-center gap-3"><span className="size-4 shrink-0 rounded border border-dashed border-brand bg-brand/35" />{h.legend.sight}</li>
          <li className="flex items-center gap-3"><span className="size-4 shrink-0 rounded bg-muted-foreground" />{h.legend.parked}</li>
        </ul>
      </div>
    </div>
  );
}

/** Soft relocation: reminders at 3 h, 2 h and 1 h, then a call, then a Ranger. */
export function RelocationTimeline() {
  const { b, f } = useT();
  return (
    <ol aria-label={b.timeline.title} className="grid gap-x-4 gap-y-6 sm:grid-cols-5">
      {b.timeline.nodes.map((node, i) => {
        const last = i === b.timeline.nodes.length - 1;
        return (
          <li key={node.t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 sm:block">
            <div className="flex flex-col items-center sm:flex-row">
              <span className={`size-4 shrink-0 rounded-full border-2 border-foreground ${last ? "bg-brand" : "bg-card"}`} />
              {last ? null : <span className="w-0.5 grow bg-border sm:ml-2 sm:h-0.5 sm:w-auto" />}
            </div>
            <div className="pb-2 sm:mt-4 sm:pb-0">
              <p className="font-display text-2xl font-semibold">{f(node.v)}</p>
              <p className="mt-1 font-semibold">{node.t}</p>
              <p className="text-sm text-muted-foreground">{node.d}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
