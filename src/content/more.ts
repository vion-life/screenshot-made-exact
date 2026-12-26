import type { PlanKey } from "@/lib/fees";
import type { Lang } from "@/lib/i18n";

export type More = {
  nav: { app: string; tech: string; cities: string; help: string };
  provTitle: string; provBadge: string; provNote: string;
  plans: { key: PlanKey; name: string; unit: string; d: string }[];
  partnersStrip: string;
  home: { stepsTitle: string; stepsLead: string; stepsLink: string; pricesLink: string; faqLink: string };
  foot: { riders: string; partners: string };
};

export const more: Record<Lang, More> = {
  nl: {
    nav: { app: "App", tech: "Technologie", cities: "Steden & partners", help: "Hulp" },
    provTitle: "Voorlopige tarieven", provBadge: "Voorlopig",
    provNote: "Dit zijn richtprijzen, afgestemd op wat deelfietsen vandaag in Brussel kosten. Ze kunnen nog wijzigen voor de lancering.",
    plans: [
      { key: "ebike", name: "E-bike, losse rit", unit: "per begonnen half uur", d: "Nooit meer dan {ebikeDay} per dag." },
      { key: "cargo", name: "Bakfiets, losse rit", unit: "per uur", d: "Nooit meer dan {cargoDay} per dag." },
      { key: "pass", name: "Maandpas", unit: "per maand", d: "De eerste 30 minuten van elke e-bikerit zijn inbegrepen." },
      { key: "social", name: "Sociaal tarief", unit: "per maand", d: "Dezelfde maandpas aan halve prijs voor wie recht heeft op een sociaal tarief." },
      { key: "dock", name: "Eigen fiets, vaste dock", unit: "per maand", d: "Een gereserveerde, beveiligde plek met opladen in de hub in je buurt." },
    ],
    partnersStrip: "Gebouwd met",
    home: { stepsTitle: "Zo werkt het", stepsLead: "Nemen, rijden, terugzetten. Meer is het niet.", stepsLink: "Alle stappen bekijken", pricesLink: "Alle tarieven bekijken", faqLink: "Alle vragen bekijken" },
    foot: { riders: "Voor fietsers", partners: "Community & partners" },
  },
  fr: {
    nav: { app: "Appli", tech: "Technologie", cities: "Villes & partenaires", help: "Aide" },
    provTitle: "Tarifs provisoires", provBadge: "Provisoire",
    provNote: "Ce sont des prix indicatifs, alignés sur ce que coûtent aujourd'hui les vélos partagés à Bruxelles. Ils peuvent encore changer avant le lancement.",
    plans: [
      { key: "ebike", name: "Vélo électrique, trajet unique", unit: "par demi-heure entamée", d: "Jamais plus de {ebikeDay} par jour." },
      { key: "cargo", name: "Vélo cargo, trajet unique", unit: "par heure", d: "Jamais plus de {cargoDay} par jour." },
      { key: "pass", name: "Pass mensuel", unit: "par mois", d: "Les 30 premières minutes de chaque trajet en vélo électrique sont comprises." },
      { key: "social", name: "Tarif social", unit: "par mois", d: "Le même pass mensuel à moitié prix pour les personnes ayant droit à un tarif social." },
      { key: "dock", name: "Votre vélo, dock fixe", unit: "par mois", d: "Une place réservée et sécurisée, avec recharge, dans le hub de votre quartier." },
    ],
    partnersStrip: "Construit avec",
    home: { stepsTitle: "Comment ça marche", stepsLead: "Prendre, rouler, remettre. C'est tout.", stepsLink: "Voir toutes les étapes", pricesLink: "Voir tous les tarifs", faqLink: "Voir toutes les questions" },
    foot: { riders: "Pour les cyclistes", partners: "Communauté & partenaires" },
  },
  en: {
    nav: { app: "App", tech: "Technology", cities: "Cities & partners", help: "Help" },
    provTitle: "Provisional prices", provBadge: "Provisional",
    provNote: "These are indicative prices, in line with what shared bikes cost in Brussels today. They may still change before launch.",
    plans: [
      { key: "ebike", name: "E-bike, single ride", unit: "per started half hour", d: "Never more than {ebikeDay} a day." },
      { key: "cargo", name: "Cargo bike, single ride", unit: "per hour", d: "Never more than {cargoDay} a day." },
      { key: "pass", name: "Monthly pass", unit: "per month", d: "The first 30 minutes of every e-bike ride are included." },
      { key: "social", name: "Social rate", unit: "per month", d: "The same monthly pass at half price for anyone entitled to a social rate." },
      { key: "dock", name: "Your own bike, fixed dock", unit: "per month", d: "A reserved, secure place with charging in the hub near you." },
    ],
    partnersStrip: "Built with",
    home: { stepsTitle: "How it works", stepsLead: "Take it, ride it, put it back. That is all.", stepsLink: "See every step", pricesLink: "See all prices", faqLink: "See all questions" },
    foot: { riders: "For riders", partners: "Community & partners" },
  },
};
