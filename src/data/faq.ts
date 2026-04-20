export interface FaqItem {
  id: string;
  question: { no: string; en: string };
  answer: { no: string; en: string };
  category: "booking" | "hytter" | "camping" | "fasiliteter" | "aktiviteter" | "praktisk";
}

export const faqItems: FaqItem[] = [
  {
    id: "1",
    category: "booking",
    question: { no: "Hvordan booker jeg hytte eller campingplass?", en: "How do I book a cabin or camping pitch?" },
    answer: {
      no: "Du booker enkelt via Visbook på vår nettside. Klikk på «Book nå»-knappen, velg datoer og ønsket overnatting, og fullfør betalingen. Du mottar bekreftelse på e-post.",
      en: "You can easily book via Visbook on our website. Click the 'Book now' button, select your dates and preferred accommodation, and complete the payment. You will receive a confirmation by email.",
    },
  },
  {
    id: "2",
    category: "booking",
    question: { no: "Hva er innsjekk- og utsjekkstider?", en: "What are the check-in and check-out times?" },
    answer: {
      no: "Innsjekk er fra kl. 15:00. Utsjekk er innen kl. 12:00. Tidlig innsjekk eller sen utsjekk kan avtales mot et tillegg dersom hytten er ledig.",
      en: "Check-in is from 15:00. Check-out is by 12:00. Early check-in or late check-out can be arranged for an additional fee if the cabin is available.",
    },
  },
  {
    id: "3",
    category: "booking",
    question: { no: "Kan jeg avbestille bookingen min?", en: "Can I cancel my booking?" },
    answer: {
      no: "Avbestilling er gratis frem til 14 dager før ankomst. Mellom 14 og 7 dager belastes 50% av totalbeløpet. Innen 7 dager belastes 100%. Vi anbefaler reiseforsikring.",
      en: "Cancellation is free up to 14 days before arrival. Between 14 and 7 days, 50% of the total amount is charged. Within 7 days, 100% is charged. We recommend travel insurance.",
    },
  },
  {
    id: "4",
    category: "hytter",
    question: { no: "Hva er inkludert i hytteleien?", en: "What is included in the cabin rental?" },
    answer: {
      no: "Alle hytter inkluderer: sengetøy og håndklær, fullt utstyrt kjøkken (oppvaskmaskin, mikrobølgeovn, komfyr, kjøleskap), bad med dusj, TV, gratis WiFi, strøm og vann.",
      en: "All cabins include: bed linen and towels, fully equipped kitchen (dishwasher, microwave, stove, fridge), bathroom with shower, TV, free WiFi, electricity and water.",
    },
  },
  {
    id: "5",
    category: "hytter",
    question: { no: "Er hyttene tilgjengelige for funksjonshemmede?", en: "Are the cabins accessible for people with disabilities?" },
    answer: {
      no: "Noen av hyttene våre er tilpasset gjester med nedsatt funksjonsevne. Kontakt oss direkte for å høre om tilgjengelighet og spesialtilpasninger.",
      en: "Some of our cabins are adapted for guests with reduced mobility. Contact us directly to ask about availability and special accommodations.",
    },
  },
  {
    id: "6",
    category: "hytter",
    question: { no: "Er det tillatt med kjæledyr i hyttene?", en: "Are pets allowed in the cabins?" },
    answer: {
      no: "Kjæledyr er tillatt i utvalgte hytter mot et tillegg på 150 NOK per natt. Vennligst informer oss om kjæledyr ved booking.",
      en: "Pets are allowed in select cabins for an additional fee of NOK 150 per night. Please inform us about pets when booking.",
    },
  },
  {
    id: "7",
    category: "camping",
    question: { no: "Hva koster en campingplass per natt?", en: "How much does a camping pitch cost per night?" },
    answer: {
      no: "Priser for campingplasser starter fra 350 NOK per natt i lavsesong og opp til 500 NOK i høysesong (juli). I prisen inkluderes 2 voksne og ett kjøretøy. Strøm koster 60 NOK ekstra.",
      en: "Camping pitch prices start from NOK 350 per night in low season and up to NOK 500 in high season (July). The price includes 2 adults and one vehicle. Electricity costs NOK 60 extra.",
    },
  },
  {
    id: "8",
    category: "camping",
    question: { no: "Trenger jeg forhåndsreservere campingplass?", en: "Do I need to pre-book a camping pitch?" },
    answer: {
      no: "Vi anbefaler sterkt å forhåndsreservere i juli og skoleferieperiodene. Utenfor høysesong tar vi gjerne imot drop-in-gjester, men vi kan ikke garantere plass.",
      en: "We strongly recommend pre-booking in July and school holiday periods. Outside peak season, we welcome drop-in guests, but we cannot guarantee availability.",
    },
  },
  {
    id: "9",
    category: "fasiliteter",
    question: { no: "Er det WiFi på campingplassen?", en: "Is there WiFi at the campsite?" },
    answer: {
      no: "Ja, vi har gratis WiFi i hele området – både i servicebygningen, på campingplassene og ved hyttene. WiFi-koden finner du i velkomstinformasjonen.",
      en: "Yes, we have free WiFi throughout the area – in the service building, at camping pitches, and at the cabins. The WiFi code can be found in the welcome information.",
    },
  },
  {
    id: "10",
    category: "fasiliteter",
    question: { no: "Er det mulighet for å vaske klær?", en: "Is there laundry available?" },
    answer: {
      no: "Ja, vi har vaskemaskin og tørketrommel i servicebygningen. Prisen er 60 NOK per vask og 50 NOK per tørk. Mynter kjøpes i resepsjonen.",
      en: "Yes, we have washing machines and dryers in the service building. The price is NOK 60 per wash and NOK 50 per dry. Coins can be purchased at reception.",
    },
  },
  {
    id: "11",
    category: "fasiliteter",
    question: { no: "Er det en kiosk eller butikk?", en: "Is there a kiosk or shop?" },
    answer: {
      no: "Ja, vi har en kiosk og en liten matutsalg i resepsjonen som er åpne i sesongen. Her selger vi mat, drikke, is, grill- og campingutstyr samt diverse nødvendigheter.",
      en: "Yes, we have a kiosk and a small food outlet in reception that are open during the season. We sell food, drinks, ice cream, BBQ and camping equipment, and various essentials.",
    },
  },
  {
    id: "12",
    category: "aktiviteter",
    question: { no: "Kan jeg leie båt eller kajak?", en: "Can I rent a boat or kayak?" },
    answer: {
      no: "Ja! Vi leier ut robåter, motorbåter, kanoer, kajakker og SUP-brett. Priser varierer fra 150 til 500 NOK per time. Henvend deg i resepsjonen for booking og utlevering.",
      en: "Yes! We rent rowing boats, motorboats, canoes, kayaks, and SUP boards. Prices range from NOK 150 to NOK 500 per hour. Enquire at reception for booking and collection.",
    },
  },
  {
    id: "13",
    category: "aktiviteter",
    question: { no: "Er det fiskemuligheter?", en: "Are there fishing opportunities?" },
    answer: {
      no: "Absolutt! Tingsakerfjorden er kjent for god fiskemuligheter. Makrell, torsk og sei er vanlig i sommersesongen. Vi selger fiskeutstyr og agn i kiosken.",
      en: "Absolutely! Tingsakerfjorden is known for great fishing opportunities. Mackerel, cod, and pollock are common in summer. We sell fishing equipment and bait in the kiosk.",
    },
  },
  {
    id: "14",
    category: "aktiviteter",
    question: { no: "Finnes det turopplegg for barn?", en: "Are there activities for children?" },
    answer: {
      no: "Ja, vi har lekeplass med trampoline, en stor hoppeborg, sandvolleyballbane, badmintonbane, og et felles TV-rom. I juli arrangeres det ukentlige aktiviteter for barn.",
      en: "Yes, we have a playground with trampoline, a large bouncy castle, beach volleyball, badminton, and a communal TV room. In July, weekly activities for children are organised.",
    },
  },
  {
    id: "15",
    category: "aktiviteter",
    question: { no: "Hvor langt er det til Dyreparken?", en: "How far is it to Dyreparken?" },
    answer: {
      no: "Dyreparken i Kristiansand ligger ca. 15 minutter med bil fra oss. Det er mulig å kjøre direkte – vi kan hjelpe deg med ruteplanlegging i resepsjonen.",
      en: "Dyreparken in Kristiansand is approximately 15 minutes by car from us. It's possible to drive directly – we can help you plan the route at reception.",
    },
  },
  {
    id: "16",
    category: "praktisk",
    question: { no: "Hva er campingreglene?", en: "What are the camping rules?" },
    answer: {
      no: "Ro etter kl. 23:00. Søppel sorteres i merkede containere. Bruk av grill er tillatt på dedikerte plasser. Kjøring på campingplassen er begrenset til 10 km/t. Respekter naboene dine.",
      en: "Quiet after 23:00. Waste must be sorted in marked containers. Use of BBQs is permitted in designated areas. Driving on the campsite is limited to 10 km/h. Please respect your neighbours.",
    },
  },
  {
    id: "17",
    category: "praktisk",
    question: { no: "Når er sesongen?", en: "When is the season?" },
    answer: {
      no: "Tingsaker Familiecamping er åpen fra 11. april til 1. september. I skoleferieperiodene (juni–august) er alle fasiliteter tilgjengelige. Utenfor høysesong er tjenestene noe begrenset.",
      en: "Tingsaker Family Camping is open from 11 April to 1 September. During school holiday periods (June–August), all facilities are available. Outside peak season, services are somewhat limited.",
    },
  },
  {
    id: "18",
    category: "praktisk",
    question: { no: "Har dere tilbud for grupper?", en: "Do you have offers for groups?" },
    answer: {
      no: "Ja, vi tilbyr grupperabatter for selskaper på 10 eller flere hytter/plasser. Kontakt oss på post@tingsakercamping.no for et skreddersydd tilbud.",
      en: "Yes, we offer group discounts for parties of 10 or more cabins/pitches. Contact us at post@tingsakercamping.no for a tailored quote.",
    },
  },
  {
    id: "19",
    category: "praktisk",
    question: { no: "Er det parkering ved campingplassen?", en: "Is there parking at the campsite?" },
    answer: {
      no: "Ja, det er gratis parkering for alle gjester. Hyttegjester får en parkeringsplass per hytte inkludert. Campinggjester parkerer ved sin plass.",
      en: "Yes, there is free parking for all guests. Cabin guests receive one parking space per cabin included. Camping guests park at their pitch.",
    },
  },
  {
    id: "20",
    category: "praktisk",
    question: { no: "Hvordan kommer jeg til Tingsaker?", en: "How do I get to Tingsaker?" },
    answer: {
      no: "Vi ligger på Tingsakerbakken 2, 4790 Lillesand. Med bil: fra E18, ta av mot Lillesand sentrum og følg skiltene til Tingsaker Camping. Buss: nærmeste bussholdeplass er 400 m unna. Fra Lillesand sentrum er det 800 m å gå.",
      en: "We are located at Tingsakerbakken 2, 4790 Lillesand. By car: from E18, take the exit towards Lillesand town centre and follow signs for Tingsaker Camping. Bus: the nearest bus stop is 400m away. From Lillesand town centre, it is an 800m walk.",
    },
  },
];

export const faqCategories = [
  { id: "booking", label: { no: "Booking", en: "Booking" } },
  { id: "hytter", label: { no: "Hytter", en: "Cabins" } },
  { id: "camping", label: { no: "Camping", en: "Camping" } },
  { id: "fasiliteter", label: { no: "Fasiliteter", en: "Facilities" } },
  { id: "aktiviteter", label: { no: "Aktiviteter", en: "Activities" } },
  { id: "praktisk", label: { no: "Praktisk info", en: "Practical info" } },
] as const;
