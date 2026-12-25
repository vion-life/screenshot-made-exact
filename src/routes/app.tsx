import { createFileRoute } from "@tanstack/react-router";

import { ContentPage } from "@/components/site/ContentPage";
import { StoreBadges } from "@/components/site/StoreBadges";
import { app } from "@/content/app";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "VION Maps | De app van VION" },
      { name: "description", content: "Navigatie, tickets en betalen in één Europese app, met beste-prijsgarantie, Wero en je NMBS-pas of MoBIB." },
      { property: "og:title", content: "VION Maps | De app van VION" },
      { property: "og:description", content: "Navigatie, tickets en betalen in één Europese app, met beste-prijsgarantie, Wero en je NMBS-pas of MoBIB." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <ContentPage pages={app} heroExtra={<StoreBadges />} />;
}
