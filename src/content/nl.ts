type Item = { t: string; d: string };

export type Dict = {
  nav: { home: string; how: string; pricing: string; rangers: string; about: string; cta: string; menu: string; language: string };
  mailSubject: string;
  home: {
    badge: string; title: string; lead: string; cta1: string; cta2: string;
    stats: { v: string; l: string }[];
    waysTitle: string; waysLead: string; ways: (Item & { tag: string })[];
    hubTitle: string; hubLead: string; hubPoints: Item[];
    appTitle: string; appLead: string; appFeatures: Item[];
    safeTitle: string; safeLead: string; safe: Item[];
    rangerTitle: string; rangerLead: string; rangerCta: string;
    ctaTitle: string; ctaLead: string;
    heroAlt: string; cargoAlt: string; rangerAlt: string;
  };
  how: {
    title: string; lead: string; steps: Item[];
    bikeTitle: string; bikeLead: string; specs: { v: string; l: string; d: string }[];
    phasesTitle: string; phasesLead: string; phases: (Item & { tag: string })[];
    leftTitle: string; leftLead: string; left: Item[];
    offlineTitle: string; offlineText: string;
  };
  pricing: {
    title: string; lead: string; payTitle: string; perRide: string;
    wero: Item; card: Item; recommended: string;
    perks: Item[]; ratesTitle: string; ratesText: string;
  };
  rangers: {
    title: string; lead: string; feeLabel: string;
    stepsTitle: string; steps: Item[]; whyTitle: string; why: Item[];
    cta: string; note: string;
  };
  about: {
    title: string; lead: string; pillars: Item[];
    blocks: Item[];
    partnersTitle: string; partnersText: string;
    contactTitle: string; contactText: string; emailLabel: string; webLabel: string;
  };
  footer: { tagline: string; explore: string; contact: string; note: string };
};

export const nl: Dict = {
  nav: { home: "Home", how: "Hoe het werkt", pricing: "Tarieven", rangers: "Community Rangers", about: "Over VION", cta: "Contact", menu: "Menu", language: "Taal" },
  mailSubject: "Vraag over VION",
  home: {
    badge: "In voorbereiding voor Brussel",
    title: "De stad, weer in beweging.",
    lead: "VION brengt e-bikes en bakfietsen naar vaste hubs op de hoek van je straat. Altijd een fiets, altijd een plek, en nooit meer fietsen die het voetpad versperren.",
    cta1: "Hoe het werkt",
    cta2: "Word Community Ranger",
    stats: [
      { v: "4", l: "e-bikes per hub in de eerste fase" },
      { v: "110 Nm", l: "trapondersteuning, ook met volle lading" },
      { v: "< 50 dBA", l: "een motor die je amper hoort" },
      { v: "{wero}", l: "kosten als je met Wero betaalt" },
    ],
    waysTitle: "Eén hub, drie manieren om te fietsen",
    waysLead: "Elke hub heeft vaste plaatsen voor deelfietsen en voor fietsen van buurtbewoners.",
    ways: [
      { tag: "Deelfiets", t: "Neem een VION-fiets", d: "Een vloot gedeelde e-bikes staat klaar in de hub, tegen sociale tarieven zodat iedereen kan meefietsen." },
      { tag: "Eigen fiets", t: "Jouw fiets, jouw dock", d: "Heb je een eigen VION? Dan heb je een gereserveerde, beveiligde plek in de hub bij jou in de buurt." },
      { tag: "Bakfiets", t: "De gezinswagen vervangen", d: "In woonwijken komen hubs met één bakfiets en twee e-bikes: genoeg voor de school, de boodschappen en het weekend." },
    ],
    hubTitle: "Hubs die de straat mooier en veiliger maken",
    hubLead: "Een VION-hub is geen losse fietsenstalling. Het is een vast punt in de wijk, ontworpen om erbij te horen.",
    hubPoints: [
      { t: "Geen enkele parkeerplaats minder", d: "Hubs komen op straathoeken waar parkeren al verboden is. Die verloren ruimte krijgt een nut, en het kruispunt blijft overzichtelijk." },
      { t: "Ontworpen in de geest van Horta", d: "Het art-nouveau-ontwerp past bij het Brusselse erfgoed, in plaats van ertegen in te gaan." },
      { t: "Orde op het voetpad", d: "Fietsen horen in een dock. Geen rondslingerende steps en fietsen meer voor je deur." },
    ],
    appTitle: "VION Maps: je digitale stadssleutel",
    appLead: "Navigatie, tickets en betalen in één app, volledig Europees.",
    appFeatures: [
      { t: "Beste-prijsgarantie", d: "De app herkent je bestaande abonnementen en berekent automatisch de voordeligste route." },
      { t: "Je passen bij de hand", d: "Je NMBS-pas of MoBIB-abonnement zit in de app en verschijnt vanzelf wanneer je bij een hub aankomt." },
      { t: "Shake to Wake", d: "Raak je fiets aan en hij is klaar om te vertrekken. Geen gezoek in menu's." },
      { t: "Betalen met Wero", d: "Kleine betalingen lopen via Wero, het Europese betaalsysteem, zonder extra kosten." },
      { t: "Eigen navigatie", d: "Routes komen uit onze eigen kaarttechnologie, niet van een techreus buiten Europa." },
      { t: "Werkt ook zonder netwerk", d: "Valt het netwerk uit, dan ontgrendel je met een code na een telefoontje met onze centrale, dag en nacht." },
    ],
    safeTitle: "Jouw ritten zijn van jou",
    safeLead: "Privacy en veiligheid zitten in de techniek zelf, niet in een belofte.",
    safe: [
      { t: "Wij kunnen je ritten niet zien", d: "VION is zo gebouwd dat we individuele verplaatsingen technisch niet kunnen bekijken of doorverkopen." },
      { t: "Stil alarm, 40 dagen lang", d: "Elke fiets heeft een eigen noodbatterij en een noodnetwerk dat blijft werken, zelfs als dieven het gsm-signaal storen." },
      { t: "Gegevens blijven in Europa", d: "Alles wordt gehost in Parijs, volgens de Europese regels voor privacy en digitale veiligheid." },
    ],
    rangerTitle: "Verdien bij in je eigen buurt",
    rangerLead: "Community Rangers zetten fietsen terug op hun plek en krijgen {ranger} per taak. Zo houden buren zelf hun straat op orde.",
    rangerCta: "Meer over Rangers",
    ctaTitle: "VION in jouw wijk of gemeente?",
    ctaLead: "We bereiden de eerste hubs voor. Laat weten dat je interesse hebt, als bewoner, stad of partner.",
    heroAlt: "Een VION-hub met vier e-bikes op een Brusselse straathoek",
    cargoAlt: "Ouder met twee kinderen op een elektrische bakfiets",
    rangerAlt: "Een Community Ranger zet een e-bike terug in de hub",
  },
  how: {
    title: "Hoe het werkt",
    lead: "Van hub tot hub in vijf stappen. Zonder gedoe, en zonder fietsen die blijven rondslingeren.",
    steps: [
      { t: "Zoek een hub", d: "VION Maps toont de hubs in je buurt en de voordeligste route, ook in combinatie met trein, tram of bus." },
      { t: "Je pas verschijnt vanzelf", d: "Kom je bij de hub aan, dan staat de juiste pas al op je scherm." },
      { t: "Raak je fiets aan", d: "Dankzij Shake to Wake is de fiets meteen klaar zodra jij hem vastneemt." },
      { t: "Fiets zonder nadenken", d: "De fiets schakelt automatisch en kiest altijd de juiste versnelling. Jij trapt, de rest gaat vanzelf." },
      { t: "Zet hem terug in een hub", d: "Klik de fiets in een vrij dock. Daar laadt hij op en is hij klaar voor de volgende." },
    ],
    bikeTitle: "De fiets",
    bikeLead: "Gebouwd en onderhouden volgens de normen van de auto-industrie, door technici met jaren ervaring.",
    specs: [
      { v: "110 Nm", l: "Koppel", d: "Krachtige middenmotor: hellingen en zware lading zijn geen probleem." },
      { v: "< 50 dBA", l: "Geluid", d: "Stiller dan een gesprek. Goed voor jou en voor de stad." },
      { v: "Automaat", l: "Schakelen", d: "De versnellingen schakelen volledig automatisch." },
      { v: "+15%", l: "Batterij-efficiëntie", d: "Verder rijden op één lading dan de marktstandaard." },
    ],
    phasesTitle: "Twee soorten hubs",
    phasesLead: "We beginnen klein en snel, en breiden daarna uit naar woonwijken.",
    phases: [
      { tag: "Fase 1", t: "Micro-hub met 4 e-bikes", d: "Compact en snel te plaatsen, voor meteen meer fietsen in de stad." },
      { tag: "Fase 2", t: "Gezinshub: 1 bakfiets + 2 e-bikes", d: "Bedoeld voor woonwijken, als alternatief voor de grote gezinswagen." },
    ],
    leftTitle: "Fiets buiten een hub achtergelaten?",
    leftLead: "We lossen het stap voor stap op, eerst vriendelijk.",
    left: [
      { t: "Je krijgt herinneringen", d: "Meldingen op 3 uur, 2 uur en 1 uur, via de app en via sms." },
      { t: "Daarna bellen we", d: "Reageer je niet, dan volgt een automatische oproep waarin je met de toetsen van je telefoon bevestigt." },
      { t: "Een Ranger springt bij", d: "Een Community Ranger uit de buurt zet de fiets terug en krijgt daarvoor {ranger}." },
    ],
    offlineTitle: "Geen netwerk? Geen probleem.",
    offlineText: "Bij een storing bel je onze centrale en ontgrendel je de fiets met een code op het toetsenbord. VION blijft 24 uur per dag, 7 dagen per week bruikbaar.",
  },
  pricing: {
    title: "Tarieven",
    lead: "Eerlijk en doorzichtig. Wie Europees betaalt, betaalt niets extra.",
    payTitle: "Kosten per betaalmethode",
    perRide: "servicekost per betaling",
    recommended: "Aanbevolen",
    wero: { t: "Wero", d: "Het Europese betaalsysteem. Geen servicekost, nooit." },
    card: { t: "Visa / Mastercard", d: "Een vaste, duidelijke servicekost die de externe kosten dekt." },
    perks: [
      { t: "Beste-prijsgarantie", d: "Heb je al een abonnement, zoals een NMBS-pas? De app houdt er rekening mee en kiest de voordeligste route." },
      { t: "Sociale tarieven", d: "De gedeelde VION-fietsen zijn beschikbaar tegen sociale tarieven, zodat de hub er voor de hele buurt is." },
      { t: "Je bestaande abonnementen tellen mee", d: "NMBS-pas en MoBIB worden in VION Maps geïntegreerd." },
    ],
    ratesTitle: "Ritprijzen",
    ratesText: "De prijzen per rit en per abonnement maken we bekend bij de lancering van de eerste hubs.",
  },
  rangers: {
    title: "Community Rangers",
    lead: "Help je buurt netjes houden en verdien er iets mee. Jij kiest wanneer.",
    feeLabel: "per uitgevoerde taak",
    stepsTitle: "Zo werkt het",
    steps: [
      { t: "Meld je aan", d: "Elke Ranger wordt geverifieerd, zodat buren weten wie er aan de fietsen komt." },
      { t: "Krijg een taak in je buurt", d: "Staat er een fiets verkeerd? Dan krijg je een melding als je in de buurt bent." },
      { t: "Zet de fiets terug en word betaald", d: "Plaats de fiets in de hub en ontvang {ranger} voor de taak." },
    ],
    whyTitle: "Waarom Rangers?",
    why: [
      { t: "Orde door de buurt zelf", d: "Niet een bestelwagen van ver, maar iemand uit de straat houdt het voetpad vrij." },
      { t: "Een eerlijke bijverdienste", d: "Een vaste vergoeding per taak, zonder kleine lettertjes." },
      { t: "Snelle reactie", d: "Omdat Rangers dichtbij wonen, staat een fiets snel weer op zijn plek." },
    ],
    cta: "Ik wil Ranger worden",
    note: "Aanmelden kan nog niet online. Stuur ons een e-mail en we houden je op de hoogte.",
  },
  about: {
    title: "Over VION",
    lead: "VION bouwt aan een stad die klimaatneutraal, veilig en voor iedereen bereikbaar is, met Europese technologie en lokaal vakmanschap.",
    pillars: [
      { t: "Klimaat en vakmanschap", d: "Technici uit de auto-industrie, onder meer van Audi Brussels en Van Hool, bouwen en onderhouden onze fietsen volgens autonormen." },
      { t: "Europese onafhankelijkheid", d: "Eigen navigatie, betalen met Wero en hosting in de EU. Geen afhankelijkheid van techreuzen buiten Europa." },
      { t: "Orde in de stad", d: "Vaste hubs maken een einde aan de wildgroei van losse deelfietsen en steps." },
    ],
    blocks: [
      { t: "Hubs die het stroomnet helpen", d: "Elke hub bevat een batterij. Samen vormen ze een virtuele energiecentrale die het net van Elia helpt stabiliseren." },
      { t: "Een open standaard voor je smartphone", d: "De houder voor je telefoon, magnetisch en met draadloos laden, wordt beheerd door een stichting zonder winstoogmerk, als open Europese standaard." },
      { t: "Onderhoud met een digitaal logboek", d: "Elke ingreep wordt geregistreerd. Zo blijven fietsen langer goed en behouden ze hun waarde." },
    ],
    partnersTitle: "Onze partners",
    partnersText: "INNKR levert de motor en aandrijving, Trackap de slimme beveiligingsmodule in elke fiets.",
    contactTitle: "Contact",
    contactText: "Ben je een stad, gemeente, partner of gewoon nieuwsgierig? Stuur ons een bericht.",
    emailLabel: "E-mail",
    webLabel: "Website",
  },
  footer: {
    tagline: "Samen bouwen aan de soevereine stad.",
    explore: "Ontdek",
    contact: "Contact",
    note: "VION is in voorbereiding. Fietsen huren via deze site kan nog niet.",
  },
};
