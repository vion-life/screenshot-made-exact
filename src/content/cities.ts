import type { Lang } from "@/lib/i18n";

import type { Page } from "./pages";

export const cities: Record<Lang, Page> = {
  nl: {
    title: "Steden & partners",
    lead: "Hubs als stedelijke infrastructuur: veiligere kruispunten, minder zware gezinswagens en een sterker stroomnet.",
    sections: [
      { title: "Wat een stad eraan heeft", items: [
        { t: "De zichtdriehoek", d: "Hubs komen op straathoeken waar parkeren al wettelijk verboden is. Het zicht op het kruispunt blijft vrij, er gaat geen enkele legale parkeerplaats verloren en verloren ruimte krijgt een functie." },
        { t: "Horta-editie", d: "Het art-nouveau-ontwerp neemt de klassieke weerstand van erfgoedcommissies weg en maakt van infrastructuur een stuk stedelijk erfgoed." },
        { t: "Orde in de openbare ruimte", d: "Fysiek verankerde hubs, beheerd via vion.systems, maken een einde aan rondslingerende deelvoertuigen." },
        { t: "Privé en gedeeld samen", d: "Elke hub heeft een vaste verdeling tussen gereserveerde docks voor eigenaars en docks voor deelfietsen tegen sociale tarieven." },
      ] },
      { title: "Uitrol in twee fasen", kind: "steps", items: [
        { t: "Fase 1: snelle uitrol", d: "Micro-hubs met uitsluitend 4 docks voor e-bikes. Meteen zichtbaar in de stad en eenvoudig te vergunnen." },
        { t: "Fase 2: de gezinswagen vervangen", d: "Hubs met precies 1 dock voor een bakfiets en 2 docks voor e-bikes, bedoeld voor woonwijken." },
      ] },
      { title: "Het Soft Relocation Protocol", lead: "Orde wordt bewaakt in stappen, over meerdere kanalen.", kind: "steps", items: [
        { t: "Meldingen", d: "Waarschuwingen op 3 uur, 2 uur en 1 uur via app en sms." },
        { t: "Telefonische oproep", d: "Blijft een digitaal antwoord uit, dan volgt een automatische oproep met bevestiging via het toetsenbord." },
        { t: "Community Ranger", d: "Een geverifieerde buurtbewoner zet de fiets terug en krijgt {ranger} per taak. Dat zorgt voor een hoge responsgraad." },
      ] },
      { title: "Energie: elke hub is een batterij", items: [
        { t: "Decentrale opslag", d: "Micro-hubs werken als BESS-eenheden: batterijen verspreid over de stad." },
        { t: "Virtuele energiecentrale", d: "Samen vormen ze een Virtual Power Plant die netstabilisatie levert aan Elia." },
      ] },
      { title: "Financiering en restwaarde", items: [
        { t: "Green Bonds", d: "De fysieke hardware, met micro-hubs en batterijen, vormt het onderpand voor groene obligaties, met zekerheid op lange termijn en een ESG-conform rendement voor investeerders." },
        { t: "Aantoonbare restwaarde", d: "Het digitale onderhoudslogboek en het batterij-algoritme van INNKR maken de staat en de waarde van elk toestel objectief." },
        { t: "Verzekerbare vloot", d: "Het stille alarm met 40 dagen autonomie en de realtime gewichtsmeting beperken risico's voor verzekeraars en hardwarepartners." },
      ] },
      { title: "Industriële heropleving", items: [
        { t: "Vakmensen opnieuw aan het werk", d: "VION zet de precisie-expertise uit de auto-industrie, onder meer van Audi Brussels en Van Hool, opnieuw in voor groene mobiliteit." },
        { t: "Een antwoord op de technische arbeidscrisis", d: "Europese productie volgens een automotive ontwikkelproces, van ontwikkeling tot eindmontage." },
      ] },
      { title: "Stand van zaken, januari 2026", kind: "steps", items: [
        { t: "NCP.brussels", d: "Indiening voor subsidies binnen Horizon Europe, Cluster 5." },
        { t: "Industriële consortia", d: "Na de infodag van 15 januari consolideert VION de partnerschappen met spelers uit energie en technologie, met het oog op de rol van Lead Partner in de komende EU-oproepen." },
        { t: "Brusselse Bouwmeester", d: "Formele voorstelling van het Horta-ontwerp en de zichtdriehoek, voor een vlotte architecturale afstemming en vergunning." },
        { t: "Consortium", d: "INNKR en Trackap zijn technisch en strategisch afgestemd, zodat de lancering zonder vertraging kan." },
      ] },
    ],
  },
  fr: {
    title: "Villes & partenaires",
    lead: "Des hubs comme infrastructure urbaine : des carrefours plus sûrs, moins de grosses voitures familiales et un réseau électrique renforcé.",
    sections: [
      { title: "Ce qu'une ville y gagne", items: [
        { t: "Le triangle de visibilité", d: "Les hubs s'installent aux coins de rue où le stationnement est déjà légalement interdit. La vue sur le carrefour reste dégagée, aucune place légale n'est perdue et un espace inutilisé trouve une fonction." },
        { t: "Édition Horta", d: "Le design Art nouveau lève la résistance habituelle des commissions du patrimoine et fait de l'infrastructure un élément du patrimoine urbain." },
        { t: "De l'ordre dans l'espace public", d: "Des hubs ancrés physiquement, gérés via vion.systems, mettent fin aux véhicules partagés abandonnés." },
        { t: "Privé et partagé ensemble", d: "Chaque hub répartit de façon fixe ses docks entre propriétaires et vélos partagés à tarif social." },
      ] },
      { title: "Un déploiement en deux phases", kind: "steps", items: [
        { t: "Phase 1 : déploiement rapide", d: "Des micro-hubs de 4 docks pour vélos électriques uniquement. Visibles tout de suite et simples à autoriser." },
        { t: "Phase 2 : remplacer la voiture familiale", d: "Des hubs avec exactement 1 dock pour vélo cargo et 2 docks pour vélos électriques, destinés aux quartiers résidentiels." },
      ] },
      { title: "Le Soft Relocation Protocol", lead: "L'ordre est assuré par étapes, sur plusieurs canaux.", kind: "steps", items: [
        { t: "Notifications", d: "Des alertes à 3 heures, 2 heures et 1 heure par l'application et par SMS." },
        { t: "Appel téléphonique", d: "Sans réponse numérique, un appel automatique suit, avec confirmation au clavier." },
        { t: "Community Ranger", d: "Un habitant vérifié replace le vélo et reçoit {ranger} par tâche. Le taux de réponse reste ainsi élevé." },
      ] },
      { title: "Énergie : chaque hub est une batterie", items: [
        { t: "Stockage décentralisé", d: "Les micro-hubs fonctionnent comme des unités BESS : des batteries réparties dans la ville." },
        { t: "Centrale électrique virtuelle", d: "Ensemble, ils forment une Virtual Power Plant qui fournit de la stabilisation de réseau à Elia." },
      ] },
      { title: "Financement et valeur résiduelle", items: [
        { t: "Green Bonds", d: "Le matériel, micro-hubs et batteries compris, sert de garantie à des obligations vertes, avec une sécurité à long terme et un rendement conforme aux critères ESG pour les investisseurs." },
        { t: "Une valeur résiduelle démontrable", d: "Le carnet d'entretien numérique et l'algorithme de batterie d'INNKR rendent l'état et la valeur de chaque appareil objectifs." },
        { t: "Une flotte assurable", d: "L'alarme silencieuse de 40 jours et la mesure de charge en temps réel limitent les risques pour les assureurs et les partenaires industriels." },
      ] },
      { title: "Renaissance industrielle", items: [
        { t: "Des professionnels de nouveau au travail", d: "VION réemploie l'expertise de précision de l'industrie automobile, notamment d'Audi Brussels et de Van Hool, au service de la mobilité verte." },
        { t: "Une réponse à la pénurie de techniciens", d: "Une production européenne selon un processus de développement automobile, de la conception à l'assemblage final." },
      ] },
      { title: "État d'avancement, janvier 2026", kind: "steps", items: [
        { t: "NCP.brussels", d: "Introduction d'une demande de subsides Horizon Europe, Cluster 5." },
        { t: "Consortiums industriels", d: "Après la journée d'information du 15 janvier, VION consolide ses partenariats avec des acteurs de l'énergie et de la technologie, en vue du rôle de Lead Partner dans les prochains appels européens." },
        { t: "Maître Architecte bruxellois", d: "Présentation formelle du design Horta et du triangle de visibilité, pour un alignement architectural et un permis rapides." },
        { t: "Consortium", d: "INNKR et Trackap sont alignés sur le plan technique et stratégique, pour un lancement sans retard." },
      ] },
    ],
  },
  en: {
    title: "Cities & partners",
    lead: "Hubs as urban infrastructure: safer junctions, fewer heavy family cars and a stronger power grid.",
    sections: [
      { title: "What a city gains", items: [
        { t: "The visibility triangle", d: "Hubs go on street corners where parking is already legally prohibited. The line of sight stays clear, not a single legal parking space is lost and unused space gets a function." },
        { t: "Horta edition", d: "The Art Nouveau design overcomes the usual resistance of heritage commissions and turns infrastructure into part of the city's heritage." },
        { t: "Order in public space", d: "Physically anchored hubs, managed through vion.systems, put an end to scattered shared vehicles." },
        { t: "Private and shared together", d: "Every hub has a fixed split between reserved docks for owners and docks for shared bikes at social rates." },
      ] },
      { title: "Roll-out in two phases", kind: "steps", items: [
        { t: "Phase 1: rapid deployment", d: "Micro-hubs with 4 e-bike docks only. Visible in the city at once and simple to permit." },
        { t: "Phase 2: replacing the family car", d: "Hubs with exactly 1 cargo bike dock and 2 e-bike docks, meant for residential areas." },
      ] },
      { title: "The Soft Relocation Protocol", lead: "Order is maintained in steps, across several channels.", kind: "steps", items: [
        { t: "Notifications", d: "Alerts at 3 hours, 2 hours and 1 hour through the app and by text message." },
        { t: "Phone call", d: "Without a digital response, an automatic call follows, confirmed on the keypad." },
        { t: "Community Ranger", d: "A verified neighbour puts the bike back and receives {ranger} per task. That keeps response rates high." },
      ] },
      { title: "Energy: every hub is a battery", items: [
        { t: "Decentralised storage", d: "Micro-hubs work as BESS units: batteries spread across the city." },
        { t: "Virtual power plant", d: "Together they form a Virtual Power Plant that provides grid stabilisation to Elia." },
      ] },
      { title: "Finance and residual value", items: [
        { t: "Green Bonds", d: "The physical hardware, including micro-hubs and batteries, is the collateral for green bonds, giving investors long-term security and ESG-compliant yields." },
        { t: "Demonstrable residual value", d: "The digital maintenance log and INNKR's battery algorithm make the condition and value of every asset objective." },
        { t: "An insurable fleet", d: "The silent alarm with 40 days of autonomy and real-time load measurement limit risk for insurers and hardware partners." },
      ] },
      { title: "Industrial renaissance", items: [
        { t: "Skilled people back at work", d: "VION re-employs high-precision expertise from the car industry, including Audi Brussels and Van Hool, in green mobility." },
        { t: "An answer to the technical labour crisis", d: "European production following an automotive development process, from development to final assembly." },
      ] },
      { title: "Where we stand, January 2026", kind: "steps", items: [
        { t: "NCP.brussels", d: "Submission for Horizon Europe Cluster 5 subsidies." },
        { t: "Industrial consortia", d: "Following the 15 January Info Day, VION is consolidating partnerships with energy and tech leaders to secure the Lead Partner role in the upcoming EU calls." },
        { t: "Brussels State Architect", d: "Formal presentation of the Horta design and the visibility triangle, for swift architectural alignment and permitting." },
        { t: "Consortium", d: "INNKR and Trackap are technically and strategically aligned, for a launch without delay." },
      ] },
    ],
  },
};
