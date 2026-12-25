import type { Lang } from "@/lib/i18n";

export type EcoStatus = "partner" | "planned" | "applied" | "talks";
export type Extra = {
  appTitle: string; appLead: string; soon: string;
  applePrefix: string; googlePrefix: string; follow: string;
  ecoTitle: string; ecoLead: string; ecoNote: string;
  statuses: Record<EcoStatus, string>;
  groups: { level: string; items: { name: string; d: string; status: EcoStatus; logo?: "innkr" | "trackap" | "here" }[] }[];
};

export const extra: Record<Lang, Extra> = {
  nl: {
    appTitle: "De VION Maps-app", appLead: "Navigeren, ontgrendelen en betalen in één app.", soon: "Binnenkort",
    applePrefix: "Download in de", googlePrefix: "Ontdek het op", follow: "Volg ons",
    ecoTitle: "Samen met Brussel, België en Europa",
    ecoLead: "VION bouwt niet alleen. We werken met overheden, netbeheerders en Europese technologie, op elk niveau.",
    ecoNote: "Bij elke naam staat waar we vandaag staan.",
    statuses: { partner: "Partner", planned: "Integratie gepland", applied: "Aanvraag ingediend", talks: "In overleg" },
    groups: [
      { level: "Brussel", items: [
        { name: "Bouwmeester Maître Architecte", d: "Voorstelling van het Horta-ontwerp en de plaatsing op straathoeken.", status: "talks" },
        { name: "NCP Brussels", d: "Begeleiding bij onze Europese subsidieaanvraag.", status: "applied" },
      ] },
      { level: "België", items: [
        { name: "NMBS en MoBIB", d: "Je bestaande abonnementen rechtstreeks in VION Maps.", status: "planned" },
        { name: "Elia", d: "Hubs als batterijen die het stroomnet helpen stabiliseren.", status: "planned" },
      ] },
      { level: "Europa", items: [
        { name: "Horizon Europe, Cluster 5", d: "Europees programma voor klimaat, energie en mobiliteit.", status: "applied" },
        { name: "Wero", d: "Het Europese betaalsysteem voor alle kleine betalingen.", status: "planned" },
      ] },
      { level: "Technologie", items: [
        { logo: "innkr", name: "INNKR", d: "Motor, aandrijving en batterijbeheer.", status: "partner" },
        { logo: "trackap", name: "Trackap", d: "De slimme beveiligingsmodule in elke fiets.", status: "partner" },
        { logo: "here", name: "HERE", d: "Kaart- en locatietechnologie.", status: "partner" },
      ] },
    ],
  },
  fr: {
    appTitle: "L'application VION Maps", appLead: "Naviguer, déverrouiller et payer dans une seule application.", soon: "Bientôt",
    applePrefix: "Télécharger dans l'", googlePrefix: "Disponible sur", follow: "Suivez-nous",
    ecoTitle: "Avec Bruxelles, la Belgique et l'Europe",
    ecoLead: "VION ne construit pas seul. Nous travaillons avec les pouvoirs publics, les gestionnaires de réseau et la technologie européenne, à chaque niveau.",
    ecoNote: "Chaque nom indique où nous en sommes aujourd'hui.",
    statuses: { partner: "Partenaire", planned: "Intégration prévue", applied: "Demande introduite", talks: "En concertation" },
    groups: [
      { level: "Bruxelles", items: [
        { name: "Bouwmeester Maître Architecte", d: "Présentation du design Horta et de l'implantation aux coins de rue.", status: "talks" },
        { name: "NCP Brussels", d: "Accompagnement de notre demande de subside européen.", status: "applied" },
      ] },
      { level: "Belgique", items: [
        { name: "SNCB et MoBIB", d: "Vos abonnements existants directement dans VION Maps.", status: "planned" },
        { name: "Elia", d: "Des hubs qui servent de batteries pour stabiliser le réseau électrique.", status: "planned" },
      ] },
      { level: "Europe", items: [
        { name: "Horizon Europe, Cluster 5", d: "Programme européen pour le climat, l'énergie et la mobilité.", status: "applied" },
        { name: "Wero", d: "Le système de paiement européen pour tous les petits paiements.", status: "planned" },
      ] },
      { level: "Technologie", items: [
        { logo: "innkr", name: "INNKR", d: "Moteur, transmission et gestion de la batterie.", status: "partner" },
        { logo: "trackap", name: "Trackap", d: "Le module de sécurité intelligent de chaque vélo.", status: "partner" },
        { logo: "here", name: "HERE", d: "Technologie de cartographie et de localisation.", status: "partner" },
      ] },
    ],
  },
  en: {
    appTitle: "The VION Maps app", appLead: "Navigate, unlock and pay in one app.", soon: "Coming soon",
    applePrefix: "Download on the", googlePrefix: "Get it on", follow: "Follow us",
    ecoTitle: "Together with Brussels, Belgium and Europe",
    ecoLead: "VION does not build alone. We work with public authorities, grid operators and European technology, at every level.",
    ecoNote: "Each name shows where we stand today.",
    statuses: { partner: "Partner", planned: "Integration planned", applied: "Application submitted", talks: "In consultation" },
    groups: [
      { level: "Brussels", items: [
        { name: "Bouwmeester Maître Architecte", d: "Presentation of the Horta design and street-corner placement.", status: "talks" },
        { name: "NCP Brussels", d: "Guidance on our European funding application.", status: "applied" },
      ] },
      { level: "Belgium", items: [
        { name: "NMBS/SNCB and MoBIB", d: "Your existing passes directly in VION Maps.", status: "planned" },
        { name: "Elia", d: "Hubs as batteries that help stabilise the power grid.", status: "planned" },
      ] },
      { level: "Europe", items: [
        { name: "Horizon Europe, Cluster 5", d: "European programme for climate, energy and mobility.", status: "applied" },
        { name: "Wero", d: "The European payment system for all small payments.", status: "planned" },
      ] },
      { level: "Technology", items: [
        { logo: "innkr", name: "INNKR", d: "Motor, drivetrain and battery management.", status: "partner" },
        { logo: "trackap", name: "Trackap", d: "The smart security module in every bike.", status: "partner" },
        { logo: "here", name: "HERE", d: "Mapping and location technology.", status: "partner" },
      ] },
    ],
  },
};
