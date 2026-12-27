import type { Lang } from "@/lib/i18n";
import type { SignupKind } from "@/lib/signup";

export type SignupText = {
  nav: string;
  cityCta: string;
  title: string;
  lead: string;
  kindLabel: string;
  kinds: Record<SignupKind, { t: string; d: string }>;
  name: string;
  email: string;
  message: string;
  messageHint: string;
  submit: string;
  sending: string;
  errName: string;
  errEmail: string;
  /** {email} is replaced with the VION contact address. */
  privacy: string;
  failed: string;
  doneTitle: string;
  doneText: string;
  again: string;
};

export const signup: Record<Lang, SignupText> = {
  nl: {
    nav: "Inschrijven",
    cityCta: "Schrijf je stad of organisatie in",
    title: "Schrijf je in",
    lead: "VION is in voorbereiding. Laat je naam en e-mailadres achter en we houden je op de hoogte.",
    kindLabel: "Ik schrijf me in als",
    kinds: {
      waitlist: { t: "Toekomstige fietser", d: "Zet me op de wachtlijst." },
      ranger: { t: "Community Ranger", d: "Ik wil fietsen terugzetten in mijn buurt." },
      city: { t: "Stad of gemeente", d: "We willen hubs in onze wijken." },
      partner: { t: "Partner", d: "Ik wil samenwerken met VION." },
    },
    name: "Naam",
    email: "E-mailadres",
    message: "Bericht (niet verplicht)",
    messageHint: "Bijvoorbeeld je wijk of gemeente.",
    submit: "Verstuur mijn inschrijving",
    sending: "Bezig met versturen…",
    errName: "Vul je naam in.",
    errEmail: "Vul een geldig e-mailadres in.",
    privacy: "We bewaren wat je hier invult om je over VION te contacteren. Wil je je gegevens laten wissen? Mail naar {email}.",
    failed: "Het versturen is niet gelukt. Probeer het opnieuw of mail naar {email}.",
    doneTitle: "Je inschrijving is ontvangen",
    doneText: "Bedankt. We houden je op de hoogte.",
    again: "Nog iemand inschrijven",
  },
  fr: {
    nav: "S'inscrire",
    cityCta: "Inscrivez votre ville ou organisation",
    title: "Inscrivez-vous",
    lead: "VION est en préparation. Laissez votre nom et votre adresse e-mail et nous vous tiendrons au courant.",
    kindLabel: "Je m'inscris comme",
    kinds: {
      waitlist: { t: "Futur cycliste", d: "Ajoutez-moi à la liste d'attente." },
      ranger: { t: "Community Ranger", d: "Je veux replacer des vélos dans mon quartier." },
      city: { t: "Ville ou commune", d: "Nous voulons des hubs dans nos quartiers." },
      partner: { t: "Partenaire", d: "Je veux collaborer avec VION." },
    },
    name: "Nom",
    email: "Adresse e-mail",
    message: "Message (facultatif)",
    messageHint: "Par exemple votre quartier ou votre commune.",
    submit: "Envoyer mon inscription",
    sending: "Envoi en cours…",
    errName: "Indiquez votre nom.",
    errEmail: "Indiquez une adresse e-mail valide.",
    privacy: "Nous conservons ce que vous saisissez ici pour vous contacter au sujet de VION. Vous voulez faire effacer vos données ? Écrivez à {email}.",
    failed: "L'envoi a échoué. Réessayez ou écrivez à {email}.",
    doneTitle: "Votre inscription est bien reçue",
    doneText: "Merci. Nous vous tiendrons au courant.",
    again: "Inscrire une autre personne",
  },
  en: {
    nav: "Sign up",
    cityCta: "Sign up your city or organisation",
    title: "Sign up",
    lead: "VION is in preparation. Leave your name and email address and we will keep you posted.",
    kindLabel: "I am signing up as",
    kinds: {
      waitlist: { t: "Future rider", d: "Put me on the waiting list." },
      ranger: { t: "Community Ranger", d: "I want to put bikes back in my neighbourhood." },
      city: { t: "City or municipality", d: "We want hubs in our neighbourhoods." },
      partner: { t: "Partner", d: "I want to work with VION." },
    },
    name: "Name",
    email: "Email address",
    message: "Message (optional)",
    messageHint: "For example your neighbourhood or municipality.",
    submit: "Send my sign-up",
    sending: "Sending…",
    errName: "Enter your name.",
    errEmail: "Enter a valid email address.",
    privacy: "We keep what you fill in here to contact you about VION. Want your details erased? Email {email}.",
    failed: "Sending did not work. Try again or email {email}.",
    doneTitle: "We have received your sign-up",
    doneText: "Thank you. We will keep you posted.",
    again: "Sign up someone else",
  },
};
