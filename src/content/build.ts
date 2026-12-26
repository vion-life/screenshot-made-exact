import type { Lang } from "@/lib/i18n";

export type Build = {
  calc: {
    title: string; lead: string; bike: string; ebike: string; cargo: string;
    duration: string; hour: string; min: string; pass: string; passHint: string;
    payment: string; wero: string; card: string;
    ride: string; fee: string; total: string; saving: string; note: string;
  };
  hub: {
    ebike: string; cargo: string;
    whereTitle: string; whereLead: string; drawingAlt: string;
    legend: { hub: string; sight: string; parked: string };
  };
  timeline: { title: string; nodes: { v: string; t: string; d: string }[] };
};

export const build: Record<Lang, Build> = {
  nl: {
    calc: {
      title: "Bereken je rit", lead: "Kies je fiets, de duur en hoe je betaalt. Je ziet meteen wat een rit zou kosten met de voorlopige tarieven.",
      bike: "Fiets", ebike: "E-bike", cargo: "Bakfiets",
      duration: "Duur van de rit", hour: "u", min: "min",
      pass: "Ik heb een maandpas", passHint: "De eerste 30 minuten van elke e-bikerit zijn inbegrepen.",
      payment: "Betalen met", wero: "Wero", card: "Visa / Mastercard",
      ride: "Rit", fee: "Servicekost", total: "Totaal",
      saving: "Met Wero betaal je {card} minder.",
      note: "Voorlopige berekening. De definitieve prijzen volgen bij de lancering.",
    },
    hub: {
      ebike: "E-bike", cargo: "Bakfiets",
      whereTitle: "Waar een hub komt", whereLead: "Op de straathoek, in de strook waar parkeren al verboden is. Fietsen zijn laag, dus het kruispunt blijft overzichtelijk.",
      drawingAlt: "Bovenaanzicht van een kruispunt met een VION-hub op de hoek, naast geparkeerde auto's, en een vrije zichtlijn over de hub.",
      legend: { hub: "VION-hub op de hoek", sight: "Vrij zicht op het kruispunt", parked: "Alle legale parkeerplaatsen blijven" },
    },
    timeline: {
      title: "Het verloop",
      nodes: [
        { v: "3 u", t: "Eerste melding", d: "App en sms" },
        { v: "2 u", t: "Tweede melding", d: "App en sms" },
        { v: "1 u", t: "Laatste melding", d: "App en sms" },
        { v: "Oproep", t: "Automatisch telefoontje", d: "Bevestigen met de toetsen" },
        { v: "{ranger}", t: "Community Ranger", d: "Zet de fiets terug in de hub" },
      ],
    },
  },
  fr: {
    calc: {
      title: "Calculez votre trajet", lead: "Choisissez votre vélo, la durée et votre moyen de paiement. Vous voyez tout de suite ce que coûterait un trajet aux tarifs provisoires.",
      bike: "Vélo", ebike: "Vélo électrique", cargo: "Vélo cargo",
      duration: "Durée du trajet", hour: "h", min: "min",
      pass: "J'ai un pass mensuel", passHint: "Les 30 premières minutes de chaque trajet en vélo électrique sont comprises.",
      payment: "Payer avec", wero: "Wero", card: "Visa / Mastercard",
      ride: "Trajet", fee: "Frais de service", total: "Total",
      saving: "Avec Wero, vous payez {card} de moins.",
      note: "Calcul provisoire. Les prix définitifs suivront au lancement.",
    },
    hub: {
      ebike: "Vélo électrique", cargo: "Vélo cargo",
      whereTitle: "Où s'installe un hub", whereLead: "Au coin de la rue, dans la bande où le stationnement est déjà interdit. Les vélos sont bas : le carrefour reste dégagé.",
      drawingAlt: "Vue du dessus d'un carrefour avec un hub VION au coin, à côté de voitures en stationnement, et une ligne de vue dégagée au-dessus du hub.",
      legend: { hub: "Hub VION au coin", sight: "Vue dégagée sur le carrefour", parked: "Toutes les places légales sont conservées" },
    },
    timeline: {
      title: "Le déroulement",
      nodes: [
        { v: "3 h", t: "Premier rappel", d: "Application et SMS" },
        { v: "2 h", t: "Deuxième rappel", d: "Application et SMS" },
        { v: "1 h", t: "Dernier rappel", d: "Application et SMS" },
        { v: "Appel", t: "Appel automatique", d: "Réponse avec les touches" },
        { v: "{ranger}", t: "Community Ranger", d: "Replace le vélo dans le hub" },
      ],
    },
  },
  en: {
    calc: {
      title: "Work out your ride", lead: "Pick your bike, the duration and how you pay. You see straight away what a ride would cost at the provisional prices.",
      bike: "Bike", ebike: "E-bike", cargo: "Cargo bike",
      duration: "Ride duration", hour: "h", min: "min",
      pass: "I have a monthly pass", passHint: "The first 30 minutes of every e-bike ride are included.",
      payment: "Pay with", wero: "Wero", card: "Visa / Mastercard",
      ride: "Ride", fee: "Service fee", total: "Total",
      saving: "With Wero you pay {card} less.",
      note: "Provisional calculation. Final prices will follow at launch.",
    },
    hub: {
      ebike: "E-bike", cargo: "Cargo bike",
      whereTitle: "Where a hub goes", whereLead: "On the street corner, in the strip where parking is already forbidden. Bikes are low, so the junction stays clear.",
      drawingAlt: "Top view of a junction with a VION hub on the corner, next to parked cars, and a clear sight line over the hub.",
      legend: { hub: "VION hub on the corner", sight: "Clear view of the junction", parked: "Every legal parking space stays" },
    },
    timeline: {
      title: "The sequence",
      nodes: [
        { v: "3 h", t: "First reminder", d: "App and text message" },
        { v: "2 h", t: "Second reminder", d: "App and text message" },
        { v: "1 h", t: "Last reminder", d: "App and text message" },
        { v: "Call", t: "Automatic phone call", d: "Answer with the keypad" },
        { v: "{ranger}", t: "Community Ranger", d: "Puts the bike back in the hub" },
      ],
    },
  },
};
