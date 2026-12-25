import type { Lang } from "@/lib/i18n";

import type { Page } from "./pages";

export const tech: Record<Lang, Page> = {
  nl: {
    title: "Fiets & technologie",
    lead: "Ontwikkeld en gebouwd volgens de normen van de auto-industrie, beveiligd met Europese technologie.",
    sections: [
      { title: "Aandrijving: INNKR Oxygen Plus", lead: "Een middenmotor die kracht en stilte combineert.", items: [
        { v: "110 Nm", t: "Koppel", d: "Een vast koppel van 110 Nm, ook met een volle bakfiets." },
        { v: "< 50 dBA", t: "Geluid", d: "De motor draagt bij aan een stillere stad." },
        { v: "IP65", t: "Weerbestendig", d: "Gecertificeerd tegen stof en water." },
        { v: "+15%", t: "Batterij-efficiëntie", d: "Hoger dan de marktstandaard, dankzij diepe software-integratie." },
      ] },
      { title: "Schakelen gaat vanzelf", items: [
        { t: "AI Smart Mode met Enviolo eShift", d: "De versnelling wordt volledig automatisch gekozen. Je rijdt altijd in de juiste versnelling." },
        { t: "Minder slijtage", d: "Automatisch schakelen voorkomt verkeerd gebruik van de aandrijving en mechanische fouten." },
        { t: "Batterij die lang meegaat", d: "Het INNKR-algoritme optimaliseert de laadcycli, zodat de batterij langer gezond blijft en haar waarde behoudt." },
      ] },
      { title: "VION Shield: de Peppino-module van Trackap", lead: "De digitale beveiliging in elke fiets.", items: [
        { t: "Stil alarm, 40 dagen autonoom", d: "Een eigen noodbatterij houdt het alarm 40 dagen actief. Het communiceert via het LoRaWAN-noodnetwerk en werkt ook wanneer gsm-stoorzenders worden gebruikt." },
        { t: "Laadgewicht in realtime", d: "De fiets meet het gewicht via de CAN-bus en voorkomt overbelasting van frame en motor. Dat beschermt de garantie." },
        { t: "Updates op afstand", d: "Nieuwe functies en beveiligingsupdates bereiken de hele vloot via OTA-updates." },
        { t: "Modulair opgebouwd", d: "Hoofdmodule, noodbatterij en zoemer zijn gescheiden. Onderhoud gaat snel en fietsen staan minder stil." },
        { t: "Higo-connectoren, IP67", d: "Gestandaardiseerde, waterdichte connectoren voor alle onderdelen." },
        { t: "Verbonden via LTE-M", d: "Een zuinige mobiele verbinding houdt elke fiets bereikbaar." },
      ] },
      { title: "Privacy en gegevens", items: [
        { t: "Zero-knowledge", d: "Privacy wordt wiskundig afgedwongen. VION kan individuele verplaatsingen technisch niet bekijken, raadplegen of verkopen." },
        { t: "Gehost in de EU", d: "Alle verbindingen lopen via AWS EU in Parijs, in lijn met GDPR en NIS2." },
        { t: "Europees betalen en navigeren", d: "Een eigen navigatie-architectuur en het betaalprotocol Wero, zonder afhankelijkheid van techreuzen buiten Europa." },
      ] },
      { title: "Kwaliteit uit de auto-industrie", items: [
        { t: "Ontwikkeld volgens het V-model", d: "Hetzelfde ontwikkelproces als in de auto-industrie zorgt voor een sluitende kwaliteitsketen, van ontwerp tot eindmontage." },
        { t: "Diagnose met de INNKR DiagBox", d: "Technici lezen elke fiets rechtstreeks uit en houden een digitaal onderhoudslogboek bij." },
        { t: "Ervaren technici", d: "Vakmensen met ervaring bij onder meer Audi Brussels en Van Hool bouwen en onderhouden de vloot." },
      ] },
      { title: "Open standaard voor je smartphone", items: [
        { t: "OMA Foundation", d: "De telefoonhouder met magnetische bevestiging en draadloos laden wordt beheerd door een non-profitorganisatie, als open Europese standaard." },
      ] },
    ],
  },
  fr: {
    title: "Vélo & technologie",
    lead: "Conçu et construit selon les normes de l'industrie automobile, protégé par une technologie européenne.",
    sections: [
      { title: "Motorisation : INNKR Oxygen Plus", lead: "Un moteur central qui allie puissance et silence.", items: [
        { v: "110 Nm", t: "Couple", d: "Un couple constant de 110 Nm, même avec un vélo cargo chargé." },
        { v: "< 50 dBA", t: "Bruit", d: "Le moteur contribue à une ville plus calme." },
        { v: "IP65", t: "Résistant aux intempéries", d: "Certifié contre la poussière et l'eau." },
        { v: "+15 %", t: "Efficacité de la batterie", d: "Supérieure à la norme du marché, grâce à une intégration logicielle poussée." },
      ] },
      { title: "Les vitesses passent toutes seules", items: [
        { t: "AI Smart Mode avec Enviolo eShift", d: "Le rapport est choisi de façon entièrement automatique. Vous roulez toujours sur la bonne vitesse." },
        { t: "Moins d'usure", d: "Le passage automatique évite les mauvaises manipulations de la transmission et les erreurs mécaniques." },
        { t: "Une batterie qui dure", d: "L'algorithme INNKR optimise les cycles de charge : la batterie reste saine plus longtemps et garde sa valeur." },
      ] },
      { title: "VION Shield : le module Peppino de Trackap", lead: "La protection numérique de chaque vélo.", items: [
        { t: "Alarme silencieuse, 40 jours d'autonomie", d: "Une batterie de secours maintient l'alarme active pendant 40 jours. Elle communique par le réseau d'urgence LoRaWAN et fonctionne même en présence de brouilleurs GSM." },
        { t: "Poids de charge en temps réel", d: "Le vélo mesure la charge via le bus CAN et évite la surcharge du cadre et du moteur. La garantie est ainsi protégée." },
        { t: "Mises à jour à distance", d: "Les nouvelles fonctions et les correctifs de sécurité atteignent toute la flotte par mises à jour OTA." },
        { t: "Conception modulaire", d: "Module principal, batterie de secours et avertisseur sont séparés. L'entretien est rapide et les vélos restent moins longtemps à l'arrêt." },
        { t: "Connecteurs Higo, IP67", d: "Des connecteurs standardisés et étanches pour tous les composants." },
        { t: "Connecté en LTE-M", d: "Une connexion mobile économe garde chaque vélo joignable." },
      ] },
      { title: "Vie privée et données", items: [
        { t: "Zero-knowledge", d: "La vie privée est garantie par les mathématiques. VION est techniquement incapable de consulter ou de vendre les déplacements individuels." },
        { t: "Hébergé dans l'UE", d: "Toutes les connexions passent par AWS EU à Paris, en conformité avec le RGPD et NIS2." },
        { t: "Paiement et navigation européens", d: "Une architecture de navigation propre et le protocole de paiement Wero, sans dépendance envers les géants du numérique hors d'Europe." },
      ] },
      { title: "La qualité de l'industrie automobile", items: [
        { t: "Développé selon le modèle en V", d: "Le même processus de développement que dans l'automobile assure une chaîne de qualité continue, de la conception à l'assemblage final." },
        { t: "Diagnostic avec l'INNKR DiagBox", d: "Les techniciens lisent chaque vélo directement et tiennent un carnet d'entretien numérique." },
        { t: "Des techniciens expérimentés", d: "Des professionnels passés notamment par Audi Brussels et Van Hool construisent et entretiennent la flotte." },
      ] },
      { title: "Un standard ouvert pour votre smartphone", items: [
        { t: "OMA Foundation", d: "Le support de téléphone à fixation magnétique et recharge sans fil est géré par une organisation sans but lucratif, comme standard européen ouvert." },
      ] },
    ],
  },
  en: {
    title: "Bike & technology",
    lead: "Developed and built to car-industry standards, protected by European technology.",
    sections: [
      { title: "Drive: INNKR Oxygen Plus", lead: "A mid-motor that combines power and quiet.", items: [
        { v: "110 Nm", t: "Torque", d: "A constant 110 Nm, even with a fully loaded cargo bike." },
        { v: "< 50 dBA", t: "Noise", d: "The motor contributes to a quieter city." },
        { v: "IP65", t: "Weatherproof", d: "Certified against dust and water." },
        { v: "+15%", t: "Battery efficiency", d: "Higher than the market standard, thanks to deep software integration." },
      ] },
      { title: "Gears change by themselves", items: [
        { t: "AI Smart Mode with Enviolo eShift", d: "The gear is chosen fully automatically. You always ride in the right gear." },
        { t: "Less wear", d: "Automatic shifting prevents misuse of the drivetrain and mechanical errors." },
        { t: "A battery that lasts", d: "The INNKR algorithm optimises charge cycles, so the battery stays healthy longer and keeps its value." },
      ] },
      { title: "VION Shield: the Peppino module by Trackap", lead: "The digital safeguard in every bike.", items: [
        { t: "Silent alarm, 40 days autonomous", d: "A backup battery keeps the alarm active for 40 days. It communicates over the LoRaWAN emergency network and works even when GSM jammers are used." },
        { t: "Load weight in real time", d: "The bike measures its load through the CAN bus and prevents overloading of frame and motor. That protects the warranty." },
        { t: "Remote updates", d: "New features and security patches reach the whole fleet through OTA updates." },
        { t: "Modular design", d: "Main module, backup battery and buzzer are separate. Maintenance is quick and bikes spend less time out of service." },
        { t: "Higo connectors, IP67", d: "Standardised, waterproof connectors for all components." },
        { t: "Connected over LTE-M", d: "A low-power mobile connection keeps every bike reachable." },
      ] },
      { title: "Privacy and data", items: [
        { t: "Zero-knowledge", d: "Privacy is enforced by mathematics. VION is technically unable to view, access or sell individual movement data." },
        { t: "Hosted in the EU", d: "All connectivity runs on AWS EU in Paris, in line with GDPR and NIS2." },
        { t: "European payment and navigation", d: "Our own navigation architecture and the Wero payment protocol, with no dependence on tech giants outside Europe." },
      ] },
      { title: "Car-industry quality", items: [
        { t: "Developed with the V-model", d: "The same development process as the car industry gives a seamless quality chain from design to final assembly." },
        { t: "Diagnosis with the INNKR DiagBox", d: "Technicians read out each bike directly and keep a digital maintenance log." },
        { t: "Experienced technicians", d: "Specialists with experience at Audi Brussels and Van Hool, among others, build and maintain the fleet." },
      ] },
      { title: "An open standard for your smartphone", items: [
        { t: "OMA Foundation", d: "The phone mount with magnetic docking and wireless charging is managed by a non-profit, as an open European standard." },
      ] },
    ],
  },
};
