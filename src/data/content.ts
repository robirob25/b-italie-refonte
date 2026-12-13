export const LINKS = {
  home: "/",
  about: "https://b-italie.com/a-propos/",
  contact: "https://b-italie.com/contact-3/",
  devis: "https://b-italie.com/demander-un-devis/",
  calendly: "https://calendly.com/sandrine_ferri/30min",
  voyagesSignature: "https://b-italie.com/nos-voyages-signature/",
  coffrets: "https://b-italie.com/coffrets-cadeaux-italie/",
  incontournables: "https://b-italie.com/voyages-incontournables-italie/",
  iconiques: "https://b-italie.com/voyages-iconiques-italie/",
  carnavalVenise: "https://b-italie.com/carnaval-venise-2027/",
  insolites: "https://b-italie.com/voyages-insolites-italie/",
  fornarina: "https://b-italie.com/escapade-fornarina/",
  immersions: "https://b-italie.com/immersions-linguistiques-italie/",
  barolosGirls: "https://b-italie.com/barolos-girls/",
  blog: "https://b-italie.com/lire-le-blog/",
  cgv: "https://b-italie.com/conditions-generales-de-vente/",
  mentions: "https://b-italie.com/mentions-legales/",
};

export const VOYAGE_SUBMENU = [
  { label: "Nos Voyages Signature", href: LINKS.voyagesSignature, tag: "Collection" },
  { label: "Nos Incontournables", href: LINKS.incontournables, tag: "Classiques" },
  { label: "Nos Iconiques", href: LINKS.iconiques, tag: "Exclusif" },
  { label: "Carnaval de Venise 2027", href: LINKS.carnavalVenise, tag: "Édition 2027" },
  { label: "Nos Insolites", href: LINKS.insolites, tag: "Hors sentiers" },
  { label: "L'Escapade Fornarina", href: LINKS.fornarina, tag: "Coup de cœur" },
  { label: "Immersions Linguistiques", href: LINKS.immersions, tag: "Apprendre" },
  { label: "Barolo's Girls", href: LINKS.barolosGirls, tag: "Entre amies" },
  { label: "Nos Coffrets Cadeaux", href: LINKS.coffrets, tag: "Offrir" },
];

export const BLOG_DESTINATIONS = [
  { label: "Lire le Blog", href: LINKS.blog },
  { label: "Rome", href: "https://b-italie.com/cat/rome/" },
  { label: "Toscane", href: "https://b-italie.com/cat/toscane/" },
  { label: "Florence", href: "https://b-italie.com/cat/florence/" },
  { label: "Val d'Orcia", href: "https://b-italie.com/cat/val-dorcia/" },
  { label: "Ligurie & La Spezia", href: "https://b-italie.com/cat/ligurie/" },
  { label: "Lieux secrets", href: "https://b-italie.com/cat/lieux-secrets/" },
];

export interface JourneyCollection {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  italicWord: string;
  description: string;
  secondaryText: string;
  cta: string;
  href: string;
  image: string;
  badge: string;
  highlights: string[];
  accentColor: string;
}

export const SIGNATURE_COLLECTIONS: JourneyCollection[] = [
  {
    id: "incontournables",
    number: "01",
    eyebrow: "Nos • Incontournables",
    title: "L'art de vivre",
    italicWord: "italien",
    description:
      "Chaque itinéraire a été imaginé pour vous offrir bien plus qu'un simple séjour : une immersion dans l'art de vivre italien, entre patrimoine, gastronomie, nature et rencontres.",
    secondaryText:
      "Inspirez-vous de nos programmes et laissez-nous les adapter selon vos envies pour créer le voyage qui vous ressemble !",
    cta: "S'inspirer",
    href: LINKS.incontournables,
    image: "./images/firenze-mia.jpg",
    badge: "Florence · Rome · Toscane",
    highlights: ["Adresses confidentielles", "Guides passionnés", "Rythme sur-mesure"],
    accentColor: "#E86F5A",
  },
  {
    id: "iconiques",
    number: "02",
    eyebrow: "Nos • Iconiques",
    title: "Des expériences",
    italicWord: "exclusives",
    description:
      "L'Italie ne se résume pas à Rome, Florence ou Venise : nous avons imaginé une collection d'expériences exclusives pour vous faire découvrir l'Italie à travers ses passions, ses traditions et son art de vivre.",
    secondaryText:
      "Ces expériences ne s'improvisent pas, elles se préparent souvent des mois, voire des années à l'avance.",
    cta: "Rêver",
    href: LINKS.iconiques,
    image: "./images/serenissima.jpg",
    badge: "Carnaval de Venise 2027",
    highlights: ["Accès privilégiés", "Palais & bals privés", "Moments d'exception"],
    accentColor: "#2D6E7E",
  },
  {
    id: "insolites",
    number: "03",
    eyebrow: "Nos • Insolites",
    title: "Sortir des sentiers",
    italicWord: "battus",
    description:
      "Nous avons imaginé des séjours et escapades pour celles et ceux qui aiment prendre leur temps, sortir des sentiers battus et faire de leur manière de voyager une véritable expérience.",
    secondaryText:
      "Parce qu'en Italie, le plus beau des itinéraires est souvent celui que l'on choisit d'emprunter autrement.",
    cta: "S'évader",
    href: LINKS.insolites,
    image: "./images/dolce-casa.jpg",
    badge: "L'Escapade Fornarina · Slow Travel",
    highlights: ["Lieux préservés", "Artisans & vignobles", "Esprit Dolce Casa"],
    accentColor: "#D99B26",
  },
];

export const GALLERY_MOMENTS = [
  {
    title: "Rooftops Romains",
    location: "Rome · Aperitivo au coucher du soleil",
    image: "./images/rooftops-romains.jpg",
    href: "https://b-italie.com/cat/rome/",
  },
  {
    title: "La Collina degli Ulivi",
    location: "Toscane · Farniente entre les oliviers",
    image: "./images/piscine-ulivi.jpg",
    href: "https://b-italie.com/cat/toscane/",
  },
  {
    title: "Duomo de Sienne",
    location: "Sienne · Marbre & lumière dorée",
    image: "./images/sienne-duomo.jpg",
    href: "https://b-italie.com/cat/toscane/",
  },
  {
    title: "L'Escapade Fornarina",
    location: "Italie Secrète · Charme absolu",
    image: "./images/fornarina.jpg",
    href: LINKS.fornarina,
  },
  {
    title: "Via dei Calzaiuoli",
    location: "Florence · Adresses de caractère",
    image: "./images/hotel-florence.jpg",
    href: "https://b-italie.com/cat/florence/",
  },
];

export const DOLCE_PILLARS = [
  {
    italian: "Dolce Vita",
    french: "Prendre le temps",
    detail: "Ralentir le rythme, savourer la lumière de fin d'après-midi et laisser place à l'imprévu heureux.",
    number: "I",
    accent: "#E86F5A",
  },
  {
    italian: "Mangiar Bene",
    french: "Savourer",
    detail: "Des tables confidentielles où les chefs revisitent les recettes de leur enfance, entre vignobles et marchés locaux.",
    number: "II",
    accent: "#F4C95D",
  },
  {
    italian: "Occhi Aperti",
    french: "S'émerveiller",
    detail: "Rencontrer un artisan, pousser la porte d'un palais caché, vibrer devant la beauté brute du Bel Paese.",
    number: "III",
    accent: "#2D6E7E",
  },
];

export const CLIENT_REVIEWS = [
  {
    name: "Laurent",
    trip: "Isola dei Pescatori · Lac Majeur",
    quote:
      "Déjeuner sur l'Isola dei Pescatori... merveilleux moments encore une fois... excellent choix de ta part !",
    rating: 5,
  },
  {
    name: "Damien",
    trip: "Sardaigne & bientôt Venise",
    quote:
      "Merci à Sandrine pour l'organisation de notre voyage en Sardaigne. Nous avons hâte de voir ce qu'elle nous réserve pour notre prochaine escapade à Venise !",
    rating: 5,
  },
  {
    name: "Rosy",
    trip: "Voyage sur-mesure en Italie",
    quote:
      "Je vous remercie pour votre accompagnement et votre écoute dans la préparation de ce voyage qui me tient fort à cœur.",
    rating: 5,
  },
  {
    name: "Stéphanie",
    trip: "Escapade à Florence",
    quote:
      "Nous avons passé une magnifique journée grâce à toi. Le programme est au top !",
    rating: 5,
  },
  {
    name: "Cassandra",
    trip: "Carnet d'adresses & conseils",
    quote:
      "Merci infiniment pour toutes vos suggestions et conseils précieux !",
    rating: 5,
  },
  {
    name: "Juliette",
    trip: "Rome · Dolce Vita",
    quote: "Une très belle expérience !",
    rating: 5,
  },
];

export const COMMITMENTS = [
  {
    title: "Voyage sur-mesure",
    description: "Chaque voyage est créé selon VOS propres envies !",
    icon: "compass",
  },
  {
    title: "Prise en charge des réservations",
    description:
      "Réservations effectuées par B. Italie Travel, membre du Collectif MYWAY.",
    icon: "shield",
    featured: true,
  },
  {
    title: "Appli disponible",
    description: "Votre voyage sous la main en quelques clics.",
    icon: "smartphone",
  },
  {
    title: "Une assistance 24/7",
    description:
      "Support voyageurs disponible à tout moment en cas de modifications ou d'imprévus.",
    icon: "headset",
  },
];
