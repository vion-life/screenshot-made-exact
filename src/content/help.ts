import type { Lang } from "@/lib/i18n";

import type { Page } from "./pages";

export const help: Record<Lang, Page> = {
  nl: {
    title: "Hulp",
    lead: "Antwoorden op de vragen die we het vaakst krijgen.",
    sections: [
      { title: "Veelgestelde vragen", kind: "faq", items: [
        { t: "Kan ik vandaag al een VION-fiets gebruiken?", d: "Nog niet. De eerste hubs zijn in voorbereiding. Via deze site kun je nog geen fiets huren." },
        { t: "Hoe neem ik een fiets?", d: "Je zoekt een hub in VION Maps. Bij aankomst verschijnt je pas vanzelf, en de fiets is klaar zodra je hem aanraakt." },
        { t: "Waar laat ik de fiets achter?", d: "Altijd in een vrij dock van een VION-hub. Daar wordt hij opgeladen voor de volgende gebruiker." },
        { t: "Wat als ik de fiets niet in een hub zet?", d: "Je krijgt herinneringen op 3 uur, 2 uur en 1 uur via app en sms, daarna een telefonische oproep. Reageer je niet, dan zet een Community Ranger de fiets terug." },
        { t: "Hoe betaal ik?", d: "Met Wero betaal je {wero} servicekost. Met Visa of Mastercard komt er {card} per betaling bij." },
        { t: "Tellen mijn abonnementen mee?", d: "Ja. VION Maps herkent abonnementen zoals je NMBS-pas of MoBIB en berekent de voordeligste route." },
        { t: "Wat als er geen netwerk is?", d: "Dan bel je onze centrale en ontgrendel je de fiets met een code op het toetsenbord. Dat kan 24 uur per dag, 7 dagen per week." },
        { t: "Kan VION zien waar ik rijd?", d: "Nee. VION is zo gebouwd dat individuele verplaatsingen technisch niet bekeken of verkocht kunnen worden." },
        { t: "Wat gebeurt er bij diefstal?", d: "Elke fiets heeft een stil alarm met een eigen noodbatterij van 40 dagen, dat blijft werken wanneer het gsm-signaal wordt gestoord." },
        { t: "Kan ik mijn eigen fiets in een hub zetten?", d: "Ja. Elke hub heeft gereserveerde docks voor eigenaars, naast de docks voor deelfietsen." },
        { t: "Hoe word ik Community Ranger?", d: "Schrijf je in via de pagina Inschrijven. Rangers worden geverifieerd en krijgen {ranger} per uitgevoerde taak." },
      ] },
    ],
  },
  fr: {
    title: "Aide",
    lead: "Les réponses aux questions qu'on nous pose le plus souvent.",
    sections: [
      { title: "Questions fréquentes", kind: "faq", items: [
        { t: "Puis-je déjà utiliser un vélo VION ?", d: "Pas encore. Les premiers hubs sont en préparation. Il n'est pas encore possible de louer un vélo sur ce site." },
        { t: "Comment prendre un vélo ?", d: "Vous cherchez un hub dans VION Maps. À votre arrivée, votre titre s'affiche tout seul et le vélo est prêt dès que vous le touchez." },
        { t: "Où laisser le vélo ?", d: "Toujours dans un dock libre d'un hub VION. Il s'y recharge pour l'utilisateur suivant." },
        { t: "Et si je ne remets pas le vélo dans un hub ?", d: "Vous recevez des rappels à 3 heures, 2 heures et 1 heure par l'application et par SMS, puis un appel téléphonique. Sans réaction, un Community Ranger replace le vélo." },
        { t: "Comment payer ?", d: "Avec Wero, les frais de service sont de {wero}. Avec Visa ou Mastercard, {card} s'ajoutent par paiement." },
        { t: "Mes abonnements comptent-ils ?", d: "Oui. VION Maps reconnaît des abonnements comme celui de la SNCB ou MoBIB et calcule l'itinéraire le plus avantageux." },
        { t: "Et s'il n'y a pas de réseau ?", d: "Vous appelez notre centrale et déverrouillez le vélo avec un code au clavier. C'est possible 24 heures sur 24, 7 jours sur 7." },
        { t: "VION peut-il voir où je roule ?", d: "Non. VION est conçu de sorte que les déplacements individuels ne peuvent techniquement pas être consultés ni vendus." },
        { t: "Que se passe-t-il en cas de vol ?", d: "Chaque vélo a une alarme silencieuse avec sa propre batterie de secours de 40 jours, qui fonctionne même si le signal GSM est brouillé." },
        { t: "Puis-je garer mon propre vélo dans un hub ?", d: "Oui. Chaque hub a des docks réservés aux propriétaires, à côté des docks pour vélos partagés." },
        { t: "Comment devenir Community Ranger ?", d: "Inscrivez-vous sur la page S'inscrire. Les Rangers sont vérifiés et reçoivent {ranger} par tâche réalisée." },
      ] },
    ],
  },
  en: {
    title: "Help",
    lead: "Answers to the questions we hear most often.",
    sections: [
      { title: "Frequently asked questions", kind: "faq", items: [
        { t: "Can I use a VION bike today?", d: "Not yet. The first hubs are in preparation. You cannot rent a bike through this site yet." },
        { t: "How do I take a bike?", d: "You find a hub in VION Maps. On arrival your pass appears by itself, and the bike is ready as soon as you touch it." },
        { t: "Where do I leave the bike?", d: "Always in a free dock at a VION hub. It charges there for the next rider." },
        { t: "What if I do not return the bike to a hub?", d: "You get reminders at 3 hours, 2 hours and 1 hour in the app and by text message, then a phone call. If you do not respond, a Community Ranger puts the bike back." },
        { t: "How do I pay?", d: "With Wero the service fee is {wero}. With Visa or Mastercard, {card} is added per payment." },
        { t: "Do my passes count?", d: "Yes. VION Maps recognises passes such as your NMBS/SNCB pass or MoBIB and calculates the most advantageous route." },
        { t: "What if there is no network?", d: "You call our control centre and unlock the bike with a code on the keypad. That works 24 hours a day, 7 days a week." },
        { t: "Can VION see where I ride?", d: "No. VION is built so that individual journeys technically cannot be viewed or sold." },
        { t: "What happens if a bike is stolen?", d: "Every bike has a silent alarm with its own 40-day backup battery, which keeps working when the mobile signal is jammed." },
        { t: "Can I park my own bike in a hub?", d: "Yes. Every hub has reserved docks for owners, next to the docks for shared bikes." },
        { t: "How do I become a Community Ranger?", d: "Sign up on the Sign up page. Rangers are verified and receive {ranger} per completed task." },
      ] },
    ],
  },
};
