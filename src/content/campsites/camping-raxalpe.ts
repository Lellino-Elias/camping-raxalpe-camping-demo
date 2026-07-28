import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-raxalpe";

const campingRaxalpe: CampsiteConfig = {
  name: "Rax Park 'n' Camp",
  shortName: "Park 'n' Camp",
  slug: "camping-raxalpe",
  ort: "Hirschwang an der Rax",
  region: "Niederösterreich",
  brandKind: "Stellplatz & Camping",
  regionLong: "Höllental · Rax-Seilbahn · Niederösterreich",

  heroVariant: "center",

  claim: "Dein Basislager am Fuß der Rax",
  claimEmphasis: "am Fuß der Rax",
  emailDetail: "eure Lage direkt neben der Talstation der Rax-Seilbahn",
  intro:
    "Direkt neben der Talstation der Rax-Seilbahn, am Eingang zum wilden Höllental: großzügige Stellplätze, Zeltwiesen und kurze Wege hinauf in die Berge — Camping mitten in der Natur.",

  statement: {
    text: "Wenige Schritte vom Stellplatz beginnt der Aufstieg auf die Rax.",
    emphasis: "auf die Rax",
  },

  pillars: [
    {
      title: "Am Fuß der Rax",
      text: "Direkt am Eingang zum Höllental liegt das Camp zwischen den Felswänden von Rax und Schneeberg.",
      image: { src: `${IMG}/gallery-02a8416464.webp`, alt: "Rax Park 'n' Camp vor der Felswand der Rax bei Hirschwang" },
    },
    {
      title: "Stellplätze & Zeltwiesen",
      text: "Großzügige Plätze für Wohnmobil und Caravan, dazu eigene Zeltwiesen — mitten im Grünen.",
      image: { src: `${IMG}/gallery-a7d9fbabb7.webp`, alt: "Zeltplätze entlang des Weges am Park 'n' Camp" },
    },
    {
      title: "Persönlich vor Ort",
      text: "Vom SB-Snack-Buffet bis zum Taxi-Shuttle ab dem Bahnhof wirst du hier herzlich umsorgt.",
      image: { src: `${IMG}/gallery-54a71dace3.webp`, alt: "Gäste entspannen vor ihrem Wohnmobil am Park 'n' Camp" },
    },
  ],

  usps: [
    "Direkt an der Rax-Seilbahn",
    "Stellplätze mit Strom",
    "Sanitär rund um die Uhr",
    "Gratis WLAN",
    "E-Ladestationen",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Warum Camper das Höllental lieben",
    headingEmphasis: "Höllental",
    intro:
      "Seit 2020 ist aus einem Geheimtipp ein beliebter Ausgangspunkt für Naturfreunde geworden: ruhige Plätze zwischen Berg und Schwarza, moderne Anlagen rund um die Uhr und die Seilbahn gleich nebenan.",
  },

  awards: [],

  saison: { von: "Mai", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/gallery-fba04f856b.webp`, alt: "Luftaufnahme des Park 'n' Camp im Höllental mit der Schwarza und bewaldeten Bergen" },
  },

  camping: {
    heading: "Dein Camp am Fuß der Rax",
    intro:
      "Vom Stellplatz direkt in die Natur: Strom, moderne Sanitäranlagen rund um die Uhr und die gemütliche Park 'n' Camp-Lodge — der Rest ist Bergluft.",
    features: [
      {
        title: "Großzügige Stellplätze",
        text: "Weite Plätze für Wohnwagen, Wohnmobil und Caravan — großteils mit eigenem Stromanschluss.",
        image: { src: `${IMG}/hero-0880d38011.webp`, alt: "Wohnmobile und Zelte am Stellplatz vor der Felswand" },
      },
      {
        title: "Zeltwiese im Grünen",
        text: "Eigene Wiesen fürs Zelt mit viel Platz — ganz ohne Reservierung, du kommst einfach an.",
        image: { src: `${IMG}/hero-b048e4bd72.webp`, alt: "Bunte Zelte auf der Wiese am Park 'n' Camp" },
      },
      {
        title: "Park 'n' Camp-Lodge",
        text: "Die Lodge mit SB-Snack-Buffet und Getränkeautomaten ist rund um die Uhr für dich geöffnet.",
        image: { src: `${IMG}/gallery-4de44e424e.webp`, alt: "Park 'n' Camp-Lodge mit Terrasse und Sonnenschirmen" },
      },
      {
        title: "Lounge & Sitzplätze",
        text: "Drinnen wie draußen gemütliche Plätze unter Sonnenschirmen — für den Abend nach der Tour.",
        image: { src: `${IMG}/gallery-b99df8f41d.webp`, alt: "Überdachte Lounge mit Sitzplätzen an der Lodge" },
      },
      {
        title: "Parken & E-Laden",
        text: "Zahlreiche Parkplätze und E-Ladestationen findest du direkt an der Talstation nebenan.",
        image: { src: `${IMG}/gallery-e452b386bc.webp`, alt: "Parkplatz und Stellflächen an der Talstation der Rax-Seilbahn" },
      },
      {
        title: "Mitten in den Bergen",
        text: "Zwischen Felswänden und Wald gelegen — von hier startest du direkt in Höllental und Rax.",
        image: { src: `${IMG}/gallery-cf83fb3eb4.webp`, alt: "Rax Park 'n' Camp vor den Gipfeln der Rax" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Rund um Rax und Schneeberg",
    intro:
      "Wandern, Biken oder mit der Seilbahn hinauf — das Höllental und seine Gipfel beginnen direkt am Platz.",
    items: [
      {
        title: "Bike- & E-Bike-Verleih",
        text: "Citybikes, Mountainbikes und E-Bikes von XS bis L leihst du direkt bei uns am Camp.",
        image: { src: `${IMG}/gallery-e995a0a821.webp`, alt: "E-Bikes und Fahrräder vor der Park 'n' Camp-Lodge" },
      },
      {
        title: "Wandern & Rax-Seilbahn",
        text: "Die Seilbahn liegt nebenan, der RUFbus bringt dich gratis zu Wanderzielen und Kulturveranstaltungen.",
        image: { src: `${IMG}/hero-cbb6f81640.webp`, alt: "Wanderkarten und Sitzbänke vor der Lodge" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Höllental",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Von Wien über A2 und S6 bis Gloggnitz, dann der B27 nach Reichenau und Hirschwang folgen — Parkplätze direkt an der Talstation.",
      },
      {
        title: "Mit dem Zug",
        text: "Mit den ÖBB umsteigefrei von Wien Hbf nach Payerbach-Reichenau (rund 1,5 Stunden), weiter mit Bus oder dem hauseigenen Taxi-Service zum Camp.",
      },
      {
        title: "Mit Bus & Shuttle",
        text: "Ab Bahnhof Payerbach-Reichenau bringen dich die Busse der Retterlinie und der RUFbus direkt zur Rax-Seilbahn.",
      },
    ],
  },

  galerie: {
    heading: "Sommer am Park 'n' Camp",
    headingEmphasis: "Park 'n' Camp",
    intro: "Berge, Bergluft und gemütliche Plätze — ein paar Eindrücke vom Park 'n' Camp am Fuß der Rax.",
    tag: "Mai bis Oktober",
    moreCount: 12,
    images: [
      { src: `${IMG}/gallery-0c8dc08c48.webp`, alt: "Sitzkabine aus einer alten Seilbahn-Gondel am Platz" },
      { src: `${IMG}/gallery-9f00b11c23.webp`, alt: "Wohnmobil mit Bergblick auf dem Platz" },
      { src: `${IMG}/hero-427b5cd9fa.webp`, alt: "Wohnmobil an der Rezeption neben der Rax-Seilbahn" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz an der Rax",
    headingEmphasis: "an der Rax",
    intro:
      "Wähle Zeitraum und Personen — wir bestätigen deine Stell- oder Zeltplatz-Reservierung gerne persönlich.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise inkl. 2 Erwachsene (Stellplatz-Basis € 8 / Zelt-Basis € 5, je + € 8 pro Person); zzgl. Strompauschale € 5, Nächtigungstaxe € 3 und Klimabeitrag € 1,70 je Person und Nacht. Kinder 6–14 J. € 4. Stand laut Website.",
    highlight: {
      title: "An der Talstation",
      text: "Rax-Seilbahn und Wanderbus starten nur wenige Schritte vom Platz.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 24, perExtraGuest: 8 },
      { id: "zelt", label: "Zeltplatz", perNight: 21, perExtraGuest: 8 },
    ],
  },

  kontakt: {
    tel: "+43 664 215 1630",
    telHref: "tel:+436642151630",
    mail: "camping@raxalpe.com",
    facebook: "https://www.facebook.com/raxseilbahn/",
    adresse: "Hirschwang an der Rax 113 · 2651 Hirschwang an der Rax · Niederösterreich",
    coords: { lat: 47.716432, lng: 15.804217 },
  },

  languages: ["DE", "EN"],

  nav: [
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Lodge", href: "#camping" },
      ],
    },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    {
      label: "Preise & Lage",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default campingRaxalpe;
