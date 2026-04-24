export interface Hytte {
  id: string;
  slug: string;
  name: { no: string; en: string };
  type: "strand" | "svaberg";
  description: { no: string; en: string };
  shortDescription: { no: string; en: string };
  sqm: number;
  maxGuests: number;
  bedrooms: number;
  beds: { no: string; en: string };
  priceFrom: number;
  priceHigh: number;
  image: string;
  images: string[];
  features: { no: string; en: string }[];
  visBookUrl: string;
}

export const hytter: Hytte[] = [
  {
    id: "1",
    slug: "strandhytte-premium",
    name: { no: "Strandhytte Premium", en: "Beachfront Premium Cabin" },
    type: "strand",
    description: {
      no: "Vår mest eksklusive hytte med direkte utsikt over Tingsakerfjorden. Nyt fantastisk havutsikt fra terrassen din, enten du er ute etter en romantisk ferie for to eller en hyggelig familieferie. Hytten er fullt utstyrt med alt du trenger for en perfekt sommerferie.",
      en: "Our most exclusive cabin with direct views over Tingsakerfjorden. Enjoy breathtaking sea views from your terrace, whether you're looking for a romantic getaway or a family holiday. The cabin is fully equipped with everything you need for the perfect summer holiday.",
    },
    shortDescription: {
      no: "Direkte sjøutsikt, stor terrasse, fullt utstyrt for 6 gjester.",
      en: "Direct sea views, large terrace, fully equipped for 6 guests.",
    },
    sqm: 45,
    maxGuests: 6,
    bedrooms: 2,
    beds: { no: "1 dobbeltseng + 2 køyesenger", en: "1 double bed + 2 bunk beds" },
    priceFrom: 1890,
    priceHigh: 2490,
    image: "https://static.wixstatic.com/media/92b63b_a66fa1746f5d49c5a25f5db778b9e156~mv2.jpeg",
    images: [
      "https://static.wixstatic.com/media/92b63b_a66fa1746f5d49c5a25f5db778b9e156~mv2.jpeg",
      "https://static.wixstatic.com/media/92b63b_2232c6a3d21141eba326bb09880ab08d~mv2_d_2000_1360_s_2.jpg",
      "https://static.wixstatic.com/media/92b63b_70633476e33440f18241a2e5a3612b07~mv2_d_2000_1333_s_2.jpg",
    ],
    features: [
      { no: "Panoramautsikt over fjorden", en: "Panoramic fjord views" },
      { no: "Stor solrik terrasse", en: "Large sunny terrace" },
      { no: "Fullt utstyrt kjøkken", en: "Fully equipped kitchen" },
      { no: "Bad med dusj", en: "Bathroom with shower" },
      { no: "TV + WiFi", en: "TV + WiFi" },
      { no: "Sengetøy inkludert", en: "Bedding included" },
      { no: "Oppvaskmaskin", en: "Dishwasher" },
      { no: "Mikrobølgeovn", en: "Microwave" },
    ],
    visBookUrl: "https://reservations.visbook.com/8274",
  },
  {
    id: "2",
    slug: "strandhytte-klassisk",
    name: { no: "Strandhytte Klassisk", en: "Beachfront Classic Cabin" },
    type: "strand",
    description: {
      no: "Idyllisk strandhytte med nydelig utsikt over sjøen og enkel tilgang til badestrand. Perfekt for familier som ønsker å kombinere komfort med nærhet til naturen. Hytten har en romslig terrasse der du kan nyte morgenkaffeen med utsikt over fjorden.",
      en: "Idyllic beachfront cabin with beautiful sea views and easy access to the sandy beach. Perfect for families who want to combine comfort with closeness to nature. The cabin has a spacious terrace where you can enjoy your morning coffee with fjord views.",
    },
    shortDescription: {
      no: "Nydelig sjøutsikt, terrasse, 5 min til sandstrand.",
      en: "Beautiful sea views, terrace, 5 min to sandy beach.",
    },
    sqm: 45,
    maxGuests: 6,
    bedrooms: 2,
    beds: { no: "1 dobbeltseng + 2 køyesenger", en: "1 double bed + 2 bunk beds" },
    priceFrom: 1690,
    priceHigh: 2190,
    image: "https://static.wixstatic.com/media/92b63b_b8a9e24909cf47cdbb279f77d91f6c6c~mv2.jpeg",
    images: [
      "https://static.wixstatic.com/media/92b63b_b8a9e24909cf47cdbb279f77d91f6c6c~mv2.jpeg",
      "https://static.wixstatic.com/media/92b63b_12b5b8eb67ec46fb90af7929618147cd~mv2.jpg",
    ],
    features: [
      { no: "Sjøutsikt", en: "Sea views" },
      { no: "Terrasse", en: "Terrace" },
      { no: "Fullt utstyrt kjøkken", en: "Fully equipped kitchen" },
      { no: "Bad med dusj", en: "Bathroom with shower" },
      { no: "TV + WiFi", en: "TV + WiFi" },
      { no: "Sengetøy inkludert", en: "Bedding included" },
      { no: "Oppvaskmaskin", en: "Dishwasher" },
    ],
    visBookUrl: "https://reservations.visbook.com/8274",
  },
  {
    id: "3",
    slug: "svaberghytte",
    name: { no: "Svaberghytte", en: "Rocky Shore Cabin" },
    type: "svaberg",
    description: {
      no: "Sjarmerende hytte plassert ved svabergene med direkte tilgang til badeplasser i fjellene. Opplev autentisk sørlandsidyll med flat svaberg å sole seg på rett utenfor døren. Perfekt for deg som elsker å bade fra berg og nyte den norske kystnaturen.",
      en: "Charming cabin situated by the rocky shore with direct access to natural swimming spots. Experience authentic southern Norway cosiness with flat rocks to sunbathe on right outside your door. Perfect for those who love rock jumping and enjoying Norwegian coastal nature.",
    },
    shortDescription: {
      no: "Svaberg utenfor døren, autentisk sørlandsidyll, rolig beliggenhet.",
      en: "Rocky shore at your doorstep, authentic southern Norway charm, peaceful location.",
    },
    sqm: 45,
    maxGuests: 6,
    bedrooms: 2,
    beds: { no: "1 dobbeltseng + 2 køyesenger", en: "1 double bed + 2 bunk beds" },
    priceFrom: 1590,
    priceHigh: 1990,
    image: "https://static.wixstatic.com/media/92b63b_7e243b8820b54ce886cc9469c890e55f~mv2.jpg",
    images: [
      "https://static.wixstatic.com/media/92b63b_7e243b8820b54ce886cc9469c890e55f~mv2.jpg",
      "https://static.wixstatic.com/media/92b63b_30a840fa09de42fcac767c411405f47b~mv2_d_2000_2996_s_2.jpg",
    ],
    features: [
      { no: "Svaberg rett utenfor", en: "Rocky shore right outside" },
      { no: "Rolig beliggenhet", en: "Peaceful location" },
      { no: "Fullt utstyrt kjøkken", en: "Fully equipped kitchen" },
      { no: "Bad med dusj", en: "Bathroom with shower" },
      { no: "TV + WiFi", en: "TV + WiFi" },
      { no: "Sengetøy inkludert", en: "Bedding included" },
    ],
    visBookUrl: "https://reservations.visbook.com/8274",
  },
  {
    id: "4",
    slug: "familiehytte",
    name: { no: "Familiehytte Stor", en: "Large Family Cabin" },
    type: "svaberg",
    description: {
      no: "Vår rommeligste hytte – perfekt for storfamilier eller vennegjenger som ønsker å feriere sammen. Med god plass til alle og beliggenhet rett ved fjorden får alle ta del i det beste Sørlandet har å tilby. Hytten har en stor terrasse og er fullt utstyrt for den travle familieferien.",
      en: "Our most spacious cabin – perfect for large families or groups of friends holidaying together. With plenty of room for everyone and a location right by the fjord, all guests can enjoy the best of southern Norway. The cabin has a large terrace and is fully equipped for a busy family holiday.",
    },
    shortDescription: {
      no: "Romslig for hele familien, terrasse, fri WiFi, alt inkludert.",
      en: "Spacious for the whole family, terrace, free WiFi, all inclusive.",
    },
    sqm: 45,
    maxGuests: 6,
    bedrooms: 2,
    beds: { no: "1 dobbeltseng + 2 køyesenger + 1 utrekksseng", en: "1 double + 2 bunk beds + 1 pull-out sofa" },
    priceFrom: 1490,
    priceHigh: 1890,
    image: "https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg",
    images: [
      "https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg",
      "https://static.wixstatic.com/media/92b63b_8dab46cd20e54be9b28b4287f39dd604~mv2.jpg",
    ],
    features: [
      { no: "Plass til 6 gjester", en: "Room for 6 guests" },
      { no: "Stor terrasse", en: "Large terrace" },
      { no: "Fullt utstyrt kjøkken", en: "Fully equipped kitchen" },
      { no: "Bad med dusj", en: "Bathroom with shower" },
      { no: "TV + WiFi", en: "TV + WiFi" },
      { no: "Sengetøy inkludert", en: "Bedding included" },
      { no: "Barnevennlig", en: "Family friendly" },
    ],
    visBookUrl: "https://reservations.visbook.com/8274",
  },
];

export function getHytteBySlug(slug: string): Hytte | undefined {
  return hytter.find((h) => h.slug === slug);
}
