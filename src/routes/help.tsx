import { createFileRoute } from "@tanstack/react-router";

import { ContentPage } from "@/components/site/ContentPage";
import { help } from "@/content/help";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Hulp en veelgestelde vragen | VION" },
      { name: "description", content: "Antwoorden over fietsen nemen en terugzetten, betalen, privacy, diefstal en Community Rangers." },
      { property: "og:title", content: "Hulp en veelgestelde vragen | VION" },
      { property: "og:description", content: "Antwoorden over fietsen nemen en terugzetten, betalen, privacy, diefstal en Community Rangers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <ContentPage pages={help} />;
}
