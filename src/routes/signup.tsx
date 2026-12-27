import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { SignupForm } from "@/components/site/SignupForm";
import { PageHero, container } from "@/components/site/parts";
import { useT } from "@/lib/i18n";
import { isSignupKind } from "@/lib/signup";

export const Route = createFileRoute("/signup")({
  validateSearch: z.object({ kind: z.string().optional().catch(undefined) }),
  head: () => ({
    meta: [
      { title: "Inschrijven | VION" },
      { name: "description", content: "Schrijf je in voor de wachtlijst, als Community Ranger, als stad of als partner van VION." },
      { property: "og:title", content: "Inschrijven | VION" },
      { property: "og:description", content: "Schrijf je in voor de wachtlijst, als Community Ranger, als stad of als partner van VION." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Signup,
});

function Signup() {
  const { s } = useT();
  const { kind } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHero title={s.title} lead={s.lead} />
      <section className={`${container} py-16 sm:py-20`}>
        <div className="mx-auto max-w-2xl">
          <SignupForm
            kind={isSignupKind(kind) ? kind : "waitlist"}
            onKindChange={(next) => void navigate({ search: { kind: next }, replace: true, resetScroll: false })}
          />
        </div>
      </section>
    </>
  );
}
