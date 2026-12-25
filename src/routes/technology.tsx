import { createFileRoute } from "@tanstack/react-router";

import { ContentPage } from "@/components/site/ContentPage";
import { tech } from "@/content/tech";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Fiets & technologie | VION" },
      { name: "description", content: "INNKR-middenmotor met 110 Nm, automatisch schakelen, stil alarm van 40 dagen en zero-knowledge privacy: de technologie achter VION." },
      { property: "og:title", content: "Fiets & technologie | VION" },
      { property: "og:description", content: "INNKR-middenmotor met 110 Nm, automatisch schakelen, stil alarm van 40 dagen en zero-knowledge privacy: de technologie achter VION." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <ContentPage pages={tech} />;
}
