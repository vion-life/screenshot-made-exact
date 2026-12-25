import { createFileRoute } from "@tanstack/react-router";

import { ContentPage } from "@/components/site/ContentPage";
import { Ecosystem } from "@/components/site/Ecosystem";
import { cities } from "@/content/cities";

export const Route = createFileRoute("/cities")({
  head: () => ({
    meta: [
      { title: "Steden & partners | VION" },
      { name: "description", content: "Hubs als stedelijke infrastructuur: zichtdriehoek, Horta-ontwerp, energieopslag, financiering en de stand van zaken." },
      { property: "og:title", content: "Steden & partners | VION" },
      { property: "og:description", content: "Hubs als stedelijke infrastructuur: zichtdriehoek, Horta-ontwerp, energieopslag, financiering en de stand van zaken." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage pages={cities}>
      <Ecosystem />
    </ContentPage>
  );
}
