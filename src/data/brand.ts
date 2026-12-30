// Facts and texts used by the style guide, the print templates and the website.
// Services and places come from the launch plan (21 Dec 2026). Prices live in `prices.ts`.
// The e-mail address, the four steps, the FAQ answers and the reply time were confirmed on 30 Dec 2026.
// Also confirmed that day: the reply time holds outside working hours, and "Möbel ab- und aufbauen" and
// "Kartons liefern" are real extras.
// New content that is not confirmed yet gets a SAMPLE mark and must be confirmed before it is printed or published.
import { prices } from './prices';

export { prices };

export const brand = {
  name: 'Umzugslinie',
  domain: 'umzugslinie.de',
  email: 'hallo@umzugslinie.de', // the mailbox exists once the domain is set up (planned for 2027)
  // The QR code on print points to our own address, which forwards to WhatsApp.
  // The printed code stays valid when the phone number changes.
  whatsappUrl: 'https://umzugslinie.de/wa',
  area: 'Berlin und Brandenburg',
};

export const services = [
  { title: 'Komplettumzug', text: 'Wir tragen, fahren und stellen auf.', href: '#' },
  { title: 'Umzugshelfer', text: 'Sie haben den Wagen, wir bringen die Hände.', href: '#' },
  { title: 'Möbeltransport', text: 'Ein Sofa, ein Schrank, eine Waschmaschine. Von Tür zu Tür.', href: '#' },
];

export const districts = [
  'Mitte',
  'Friedrichshain-Kreuzberg',
  'Pankow',
  'Charlottenburg-Wilmersdorf',
  'Spandau',
  'Steglitz-Zehlendorf',
  'Tempelhof-Schöneberg',
  'Neukölln',
  'Treptow-Köpenick',
  'Marzahn-Hellersdorf',
  'Lichtenberg',
  'Reinickendorf',
];

export const umland = ['Potsdam', 'Falkensee', 'Bernau', 'Oranienburg', 'Hennigsdorf'];

export const steps = [
  { title: 'Anfrage', text: 'Per WhatsApp oder Formular. Antwort meist innerhalb einer Stunde.' },
  { title: 'Fotos', text: 'Sie schicken Fotos der Räume. Wir schätzen Zeit und Preis.' },
  { title: 'Umzugstag', text: 'Wir kommen pünktlich, tragen, fahren und stellen auf.' },
  { title: 'Angekommen', text: 'Sie zahlen die Stunden, die wir gebraucht haben.' },
];

export const faq = [
  {
    q: 'Was kostet ein Umzug in Berlin?',
    a: `Wir rechnen nach Zeit ab: ${prices.first.amount} ${prices.first.unit}, danach ${prices.then.amount} pro Stunde. Der Rechner schätzt vorab Zeit und Preis für Ihren Umzug.`,
  },
  {
    q: 'Brauche ich eine Halteverbotszone?',
    a: 'In vielen Berliner Straßen ja. Sie beantragen die Zone beim Bezirksamt, am besten, sobald der Termin steht. Unser Ratgeber erklärt die Schritte.',
  },
  {
    q: 'Fahren Sie auch ins Umland?',
    a: 'Ja. Potsdam, Falkensee, Bernau, Oranienburg und Hennigsdorf gehören zu unserer Linie.',
  },
];

export const nav = [
  { label: 'Leistungen', href: '#' },
  { label: 'Preise', href: '#' },
  { label: 'Rechner', href: '#' },
  { label: 'Ratgeber', href: '#' },
];
