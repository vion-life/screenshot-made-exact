import { useId, useState } from "react";

import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { formatEuro, rideCost, type BikeKind, type PaymentMethod } from "@/lib/fees";
import { useT } from "@/lib/i18n";

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { id: T; text: string }[]; onChange: (next: T) => void }) {
  return (
    <div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <div role="group" aria-label={label} className="mt-2 grid grid-cols-2 gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
              value === o.id ? "border-transparent bg-primary text-primary-foreground" : "bg-card hover:bg-accent"
            }`}
          >
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function RideCalculator() {
  const { b, m, f, lang } = useT();
  const c = b.calc;
  const passId = useId();
  const [bike, setBike] = useState<BikeKind>("ebike");
  const [minutes, setMinutes] = useState(45);
  const [pass, setPass] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>("wero");

  const cost = rideCost({ bike, minutes, pass, method });
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const duration = [hours ? `${hours} ${c.hour}` : "", rest || !hours ? `${rest} ${c.min}` : ""].filter(Boolean).join(" ");
  const eur = (n: number) => formatEuro(n, lang);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="space-y-7 rounded-3xl border bg-card p-6 sm:p-8">
        <Choice label={c.bike} value={bike} onChange={setBike} options={[{ id: "ebike", text: c.ebike }, { id: "cargo", text: c.cargo }]} />
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-medium text-muted-foreground">{c.duration}</p>
            <p className="font-display text-xl font-semibold" data-testid="calc-duration">{duration}</p>
          </div>
          <Slider className="mt-4" aria-label={c.duration} min={15} max={240} step={15} value={[minutes]} onValueChange={(v) => setMinutes(v[0] ?? 45)} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <label htmlFor={passId} className="min-w-0">
            <span className="block font-semibold">{c.pass}</span>
            <span className="block text-sm text-muted-foreground">{c.passHint}</span>
          </label>
          <Switch id={passId} checked={pass} onCheckedChange={setPass} />
        </div>
        <Choice label={c.payment} value={method} onChange={setMethod} options={[{ id: "wero", text: c.wero }, { id: "card", text: c.card }]} />
      </div>

      <div className="flex flex-col rounded-3xl bg-primary p-6 text-primary-foreground sm:p-8" aria-live="polite">
        <span className="self-start rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">{m.provBadge}</span>
        <dl className="mt-8 space-y-3 text-lg">
          <div className="flex justify-between gap-4"><dt className="opacity-75">{c.ride}</dt><dd data-testid="calc-ride">{eur(cost.ride)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="opacity-75">{c.fee}</dt><dd data-testid="calc-fee">{eur(cost.fee)}</dd></div>
        </dl>
        <div className="mt-6 border-t border-primary-foreground/20 pt-6">
          <p className="text-sm opacity-75">{c.total}</p>
          <p className="mt-1 font-display text-6xl font-semibold" data-testid="calc-total">{eur(cost.total)}</p>
        </div>
        {cost.fee > 0 ? <p className="mt-4 font-medium text-brand">{f(c.saving)}</p> : null}
        <p className="mt-auto pt-8 text-sm opacity-70">{c.note}</p>
      </div>
    </div>
  );
}
