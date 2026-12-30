// Facts and sample content used by the style guide and the print templates.
// Prices, services and places come from the launch plan (21 Dec 2026).
// Everything marked SAMPLE must be confirmed before it is printed or published.

export const brand = {
  name: 'Umzugslinie',
  domain: 'umzugslinie.de',
  email: 'hallo@umzugslinie.de', // SAMPLE: mailbox not set up yet
  // The QR code on print points to our own address, which forwards to WhatsApp.
  // The printed code stays valid when the phone number changes.
  whatsappUrl: 'https://umzugslinie.de/wa',
  area: 'Berlin und Brandenburg',
};

export const prices = {
  first: { amount: '135 €', unit: 'für die ersten 2 Stunden' },
  then: { amount: '65 €', unit: 'für jede weitere Stunde' },
};

export const services = [
  { title: 'Komplettumzug', text: 'Tragen, fahren, aufstellen. Wir übernehmen den ganzen Tag.', href: '#' },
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

// SAMPLE: the four steps are a proposal for the site, not an agreed process.
export const steps = [
  { title: 'Anfrage', text: 'Per WhatsApp oder Formular. Antwort meist innerhalb einer Stunde.' },
  { title: 'Fotos', text: 'Sie schicken Bilder der Räume. Wir schätzen Zeit und Preis.' },
  { title: 'Umzugstag', text: 'Wir kommen pünktlich, tragen, fahren und stellen auf.' },
  { title: 'Angekommen', text: 'Abrechnung nach Stunden. Sie zahlen, was gebraucht wurde.' },
];

// SAMPLE answers: wording and conditions to be confirmed.
export const faq = [
  {
    q: 'Was kostet ein Umzug in Berlin?',
    a: 'Wir rechnen nach Zeit ab: 135 € für die ersten 2 Stunden, danach 65 € pro Stunde. Mit dem Rechner sehen Sie vorab, womit Sie rechnen können.',
  },
  {
    q: 'Brauche ich eine Halteverbotszone?',
    a: 'In vielen Berliner Straßen ja. Sie beantragen sie beim Bezirksamt, am besten zwei Wochen vor dem Umzug. Unser Ratgeber erklärt die Schritte.',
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
