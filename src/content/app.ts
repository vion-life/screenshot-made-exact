import type { Lang } from "@/lib/i18n";

import type { Page } from "./pages";

export const app: Record<Lang, Page> = {
  nl: {
    title: "VION Maps",
    lead: "Je digitale stadssleutel: navigatie, tickets en betalen in één Europese app.",
    sections: [
      { title: "Alles in één app", items: [
        { t: "Navigatie", d: "Routes door de stad op basis van onze eigen navigatie-architectuur." },
        { t: "Tickets en abonnementen", d: "Je bestaande abonnementen, zoals je NMBS-pas of MoBIB, zitten gewoon in de app." },
        { t: "Beste-prijsgarantie", d: "De app herkent je abonnementen en berekent automatisch de voordeligste route, zodat je netto bespaart." },
        { t: "Betalen met Wero", d: "Alle kleine betalingen lopen via Wero, aan {wero} kosten. Betaal je met Visa of Mastercard, dan komt er {card} servicekost bij." },
        { t: "Pop-ups in de buurt", d: "Kom je bij een hub aan, dan verschijnt de juiste pas vanzelf op je scherm. Zoeken in menu's is niet nodig." },
        { t: "Shake to Wake", d: "De fiets is meteen klaar zodra jij hem aanraakt." },
      ] },
      { title: "Ook als het misloopt", items: [
        { t: "Ontgrendelen zonder netwerk", d: "Valt het digitale netwerk uit, dan bel je onze centrale en ontgrendel je met een code op het toetsenbord. Dag en nacht." },
        { t: "Herinneringen op tijd", d: "Staat je fiets niet in een hub, dan krijg je meldingen op 3 uur, 2 uur en 1 uur, in de app en via sms." },
      ] },
      { title: "De volledige roadmap via één QR-code", items: [
        { t: "Linktree-portaal", d: "Op al onze documentatie staat een QR-code. Die leidt naar een eenvoudige zwart-witpagina met de volledige digitale roadmap." },
      ] },
    ],
  },
  fr: {
    title: "VION Maps",
    lead: "Votre clé numérique de la ville : navigation, titres de transport et paiement dans une seule application européenne.",
    sections: [
      { title: "Tout dans une seule application", items: [
        { t: "Navigation", d: "Des itinéraires en ville basés sur notre propre architecture de navigation." },
        { t: "Titres et abonnements", d: "Vos abonnements existants, comme l'abonnement SNCB ou MoBIB, sont simplement dans l'application." },
        { t: "Garantie du meilleur prix", d: "L'application reconnaît vos abonnements et calcule automatiquement l'itinéraire le plus avantageux : vous économisez." },
        { t: "Payer avec Wero", d: "Tous les petits paiements passent par Wero, à {wero} de frais. Avec Visa ou Mastercard, des frais de service de {card} s'ajoutent." },
        { t: "Pop-ups de proximité", d: "À votre arrivée au hub, le bon titre s'affiche tout seul. Inutile de chercher dans les menus." },
        { t: "Shake to Wake", d: "Le vélo est prêt dès que vous le touchez." },
      ] },
      { title: "Même quand ça coince", items: [
        { t: "Déverrouiller sans réseau", d: "En cas de panne du réseau numérique, vous appelez notre centrale et déverrouillez avec un code au clavier. Jour et nuit." },
        { t: "Des rappels à temps", d: "Si votre vélo n'est pas dans un hub, vous recevez des notifications à 3 heures, 2 heures et 1 heure, dans l'application et par SMS." },
      ] },
      { title: "Toute la feuille de route par un QR code", items: [
        { t: "Portail Linktree", d: "Toute notre documentation porte un QR code. Il mène à une page sobre en noir et blanc avec la feuille de route numérique complète." },
      ] },
    ],
  },
  en: {
    title: "VION Maps",
    lead: "Your digital city key: navigation, ticketing and payment in one European app.",
    sections: [
      { title: "Everything in one app", items: [
        { t: "Navigation", d: "Routes through the city built on our own navigation architecture." },
        { t: "Tickets and passes", d: "The passes you already have, such as your NMBS/SNCB pass or MoBIB, simply live in the app." },
        { t: "Best price guarantee", d: "The app recognises your passes and automatically calculates the most advantageous route, so you save." },
        { t: "Pay with Wero", d: "All small payments run through Wero, at a {wero} fee. Pay by Visa or Mastercard and a {card} service fee is added." },
        { t: "Proximity pop-ups", d: "When you arrive at a hub, the right pass appears on your screen by itself. No searching through menus." },
        { t: "Shake to Wake", d: "The bike is ready the moment you touch it." },
      ] },
      { title: "Also when things go wrong", items: [
        { t: "Unlock without a network", d: "If the digital network fails, you call our control centre and unlock with a code on the keypad. Day and night." },
        { t: "Reminders in time", d: "If your bike is not in a hub, you get alerts at 3 hours, 2 hours and 1 hour, in the app and by text message." },
      ] },
      { title: "The full roadmap through one QR code", items: [
        { t: "Linktree portal", d: "All our documentation carries a QR code. It leads to a plain black-and-white page with the full digital roadmap." },
      ] },
    ],
  },
};
