import { useMutation } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/lib/i18n";
import { LINKS } from "@/lib/links";
import { SIGNUP_KINDS, isSignupKind, signupSchema, type SignupKind } from "@/lib/signup";
import { submitSignup } from "@/lib/signup.functions";

export function SignupForm({ kind, onKindChange }: { kind: SignupKind; onKindChange: (next: SignupKind) => void }) {
  const { s, lang } = useT();
  const hydrated = useHydrated();
  const send = useServerFn(submitSignup);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean }>({});

  const mutation = useMutation({
    mutationFn: async (data: ReturnType<typeof signupSchema.parse>) => {
      const result = await send({ data });
      if (!result.ok) throw new Error("signup failed");
    },
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = signupSchema.safeParse({ name, email, kind, message, lang, trap });
    if (!parsed.success) {
      const bad = new Set(parsed.error.issues.map((issue) => issue.path[0]));
      setErrors({ name: bad.has("name"), email: bad.has("email") });
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  }

  if (mutation.isSuccess) {
    return (
      <div role="status" className="rounded-3xl border bg-card p-8 sm:p-10">
        <CircleCheck className="size-10 text-brand" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold">{s.doneTitle}</h2>
        <p className="mt-2 text-muted-foreground">{s.doneText}</p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            mutation.reset();
          }}
        >
          {s.again}
        </Button>
      </div>
    );
  }

  const fieldClass = "mt-2 h-12 rounded-xl";

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6 rounded-3xl border bg-card p-6 sm:p-10">
      <fieldset>
        <legend className="text-sm font-medium text-muted-foreground">{s.kindLabel}</legend>
        <RadioGroup
          value={kind}
          onValueChange={(next) => {
            if (isSignupKind(next)) onKindChange(next);
          }}
          className="mt-3 grid gap-3 sm:grid-cols-2"
        >
          {SIGNUP_KINDS.map((id) => (
            <label
              key={id}
              htmlFor={`kind-${id}`}
              className={`grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border p-4 transition-colors ${kind === id ? "border-foreground bg-accent" : "hover:bg-accent/50"}`}
            >
              <RadioGroupItem id={`kind-${id}`} value={id} className="mt-1" />
              <span className="min-w-0">
                <span className="block font-semibold">{s.kinds[id].t}</span>
                <span className="block text-sm text-muted-foreground">{s.kinds[id].d}</span>
              </span>
            </label>
          ))}
        </RadioGroup>
      </fieldset>

      <div>
        <Label htmlFor="signup-name">{s.name}</Label>
        <Input
          id="signup-name"
          className={fieldClass}
          autoComplete="name"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name}
          aria-describedby={errors.name ? "signup-name-error" : undefined}
        />
        {errors.name ? <p id="signup-name-error" className="mt-1.5 text-sm text-destructive">{s.errName}</p> : null}
      </div>

      <div>
        <Label htmlFor="signup-email">{s.email}</Label>
        <Input
          id="signup-email"
          type="email"
          className={fieldClass}
          autoComplete="email"
          maxLength={255}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email}
          aria-describedby={errors.email ? "signup-email-error" : undefined}
        />
        {errors.email ? <p id="signup-email-error" className="mt-1.5 text-sm text-destructive">{s.errEmail}</p> : null}
      </div>

      <div>
        <Label htmlFor="signup-message">{s.message}</Label>
        <Textarea
          id="signup-message"
          className="mt-2 rounded-xl"
          rows={4}
          maxLength={1000}
          placeholder={s.messageHint}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <input
        type="text"
        name="company_website"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />

      {mutation.isError ? (
        <p role="alert" className="text-sm font-medium text-destructive">{s.failed.replace("{email}", LINKS.email)}</p>
      ) : null}

      <Button type="submit" size="xl" variant="brand" className="w-full" disabled={!hydrated || mutation.isPending}>
        {mutation.isPending ? s.sending : s.submit}
      </Button>
      <p className="text-sm text-muted-foreground">{s.privacy.replace("{email}", LINKS.email)}</p>
    </form>
  );
}
