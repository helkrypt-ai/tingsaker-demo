export interface BlogPost {
  id: string;
  slug: string;
  title: { no: string; en: string };
  excerpt: { no: string; en: string };
  content: { no: string; en: string };
  author: string;
  publishedAt: string;
  category: { no: string; en: string };
  image: string;
  readTime: number;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "topp-5-aktiviteter-lillesand",
    title: {
      no: "Topp 5 aktiviteter i Lillesand denne sommeren",
      en: "Top 5 Activities in Lillesand This Summer",
    },
    excerpt: {
      no: "Lillesand er et av Sørlandets vakreste kystbyer. Her er våre fem favorittaktiviteter for deg som bor på Tingsaker denne sommeren.",
      en: "Lillesand is one of the most beautiful coastal towns in southern Norway. Here are our five favourite activities for guests staying at Tingsaker this summer.",
    },
    content: {
      no: `## Topp 5 aktiviteter i Lillesand denne sommeren

Lillesand er kjent for sin pittoreske hvite trehusbebyggelse, blanke svaberg og idylliske skjærgård. Fra Tingsaker Familiecamping er du perfekt plassert for å utforske alt det beste byen og omegn har å tilby.

### 1. Utforsking av Lillesand sentrum

Bare 5 minutters gange fra campingplassen finner du Lillesand sentrum med sjarmerende hvite trehus, koselige kafeer og butikker. Kaikanten er spesielt vakker i sommerabendstiden – ta en iskrem og nyt solnedgangen over fjorden.

### 2. Kajakkpadling i skjærgården

Lei en kajak hos oss og ta deg ut i den vakre skjærgården rundt Lillesand. Her kan du utforske holmer og skjær, bade fra svaberg langt fra strandene, og oppleve kystnaturen på dens egne premisser. Perfekt for både nybegynnere og erfarne padlere.

### 3. Besøk Dyreparken i Kristiansand

Bare 15 minutter med bil fra oss ligger Norges mest besøkte turistattraksjon – Dyreparken med Abra Havn og Kardemomme By. Uunngåelig for familier med barn! Tips: kjøp billetter på forhånd for å unngå kø.

### 4. Fiske i Tingsakerfjorden

Kast snøret fra land eller lei en av våre robåter for en ordentlig fiskeopplevelse. Makrell og torsk er vanlig bytte i sommersesongen. Utstyr kan kjøpes i kiosken vår.

### 5. Vandring i Flørenesskogen

Like ved campingplassen finner du Flørenesskogen – et naturreservat med merkede stier for alle nivåer. Vakker utsikt over fjorden, fuglekvitter og frisk luft. Perfekt for en morgentur før frokosten.`,
      en: `## Top 5 Activities in Lillesand This Summer

Lillesand is known for its picturesque white wooden houses, smooth rocky shores, and idyllic archipelago. From Tingsaker Family Camping, you are perfectly placed to explore all the best the town and surroundings have to offer.

### 1. Exploring Lillesand Town Centre

Just 5 minutes' walk from the campsite, you'll find Lillesand town centre with charming white wooden houses, cosy cafes, and shops. The quayside is particularly beautiful in the summer evenings – grab an ice cream and enjoy the sunset over the fjord.

### 2. Kayaking in the Archipelago

Rent a kayak from us and head out into the beautiful archipelago around Lillesand. Here you can explore islets and skerries, swim from rocky shores far from the beaches, and experience the coastal nature on its own terms. Perfect for both beginners and experienced paddlers.

### 3. Visit Dyreparken in Kristiansand

Just 15 minutes by car away is Norway's most visited tourist attraction – Dyreparken with Abra Havn and Kardemomme By. A must for families with children! Tip: buy tickets in advance to avoid queues.

### 4. Fishing in Tingsakerfjorden

Cast a line from shore or rent one of our rowing boats for a proper fishing experience. Mackerel and cod are common catches in summer. Equipment can be purchased from our kiosk.

### 5. Hiking in Flørenesskogen

Right next to the campsite you'll find Flørenesskogen – a nature reserve with marked trails for all levels. Beautiful views over the fjord, birdsong, and fresh air. Perfect for a morning walk before breakfast.`,
    },
    author: "Espen Sjølund",
    publishedAt: "2026-06-15",
    category: { no: "Opplevelser", en: "Experiences" },
    image: "https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg",
    readTime: 4,
  },
  {
    id: "2",
    slug: "ny-servicebygning-2026",
    title: {
      no: "Vi har oppgradert – ny servicebygning og nye fasiliteter for 2026",
      en: "We've upgraded – new service building and new facilities for 2026",
    },
    excerpt: {
      no: "Vi er stolte av å annonsere en rekke oppgraderinger for sesongen 2026. Ny servicebygning, oppgradert lekeplass og nye badeplasser – alt for å gjøre ferien din enda bedre.",
      en: "We are proud to announce a range of upgrades for the 2026 season. New service building, upgraded playground and new bathing areas – all to make your holiday even better.",
    },
    content: {
      no: `## Nytt og oppgradert for sommeren 2026

Vi har jobbet hardt gjennom vinteren for å gjøre Tingsaker Familiecamping enda bedre for deg og din familie. Her er et sammendrag av hva som er nytt i 2026.

### Ny og moderne servicebygning

Vår servicebygning er totalrenovert med:
- Nye, romslige dusjer med varmt vann
- Familietoaletter med stellerom
- Moderne vaske- og tørkemaskiner
- Lyst og innbydende kjøkkenareal
- Tilpasset toalett for funksjonshemmede

### Oppgradert lekeplass

Lekeplassen er utvidet og utstyrt med ny trampoline, klatrestativ, sandkasse og balansebane. Den store hoppeborg er tilbake for en ny sesong!

### Nye badeplasser

Vi har ryddet og tilrettelagt to nye badeplasser ved svabergene, med utendørs dusj, badetrapp og flytebøyer.

### Ny kiosk og matservering

Kiosken er oppgradert med bredere utvalg av varer, fersk kaffe og varme retter til lunsj. Vi satser stort på kortreist mat fra lokale produsenter.

Vi gleder oss til å ønske deg velkommen til en fantastisk sommer 2026!`,
      en: `## New and Upgraded for Summer 2026

We have worked hard throughout the winter to make Tingsaker Family Camping even better for you and your family. Here is a summary of what's new in 2026.

### New and Modern Service Building

Our service building has been completely renovated with:
- New, spacious showers with hot water
- Family toilets with baby changing facilities
- Modern washing and drying machines
- Bright and welcoming kitchen area
- Accessible toilet for people with disabilities

### Upgraded Playground

The playground has been expanded and equipped with a new trampoline, climbing frame, sandpit, and balance trail. The large bouncy castle is back for another season!

### New Bathing Areas

We have cleared and developed two new bathing spots by the rocky shores, with outdoor showers, bathing steps, and buoys.

### New Kiosk and Food Service

The kiosk has been upgraded with a wider range of goods, fresh coffee, and hot lunch dishes. We are focusing on locally sourced food from local producers.

We look forward to welcoming you to a fantastic summer 2026!`,
    },
    author: "Espen Sjølund",
    publishedAt: "2026-05-01",
    category: { no: "Nyheter", en: "News" },
    image: "https://static.wixstatic.com/media/92b63b_cde470bcbee3491ab0eae291dd3738dc~mv2.jpg",
    readTime: 3,
  },
  {
    id: "3",
    slug: "pakk-rett-for-camping",
    title: {
      no: "Pakkelisten: Alt du trenger for en perfekt campingferie",
      en: "The Packing List: Everything You Need for a Perfect Camping Holiday",
    },
    excerpt: {
      no: "Er du ny på camping, eller trenger du litt hjelp til å huske alt? Vi har laget en komplett pakkeliste for campingferie på Tingsaker.",
      en: "Are you new to camping, or do you need some help remembering everything? We have put together a complete packing list for a camping holiday at Tingsaker.",
    },
    content: {
      no: `## Pakkelisten: Alt du trenger for en perfekt campingferie

Enten du bor i hytte eller på campingplassen vår, er god forberedelse halve moroa. Her er vår komplette pakkeliste.

### Generelt (hytter og camping)
- Solkrem (norsk sol kan være sterk i juli!)
- Badetøy og badehåndklær
- Sandaler og fottøy for svaberg
- Myggsalve (spesielt om kvelden)
- Lett vindjakke
- Komfortable gåsko for turer

### Ekstra for campinggjester
- Telt med insektnett
- Sovepose tilpasset sommertemperaturer
- Liggeunderlag eller luftmadrass
- Campingkjøkken eller grillutstyr
- Campingstol og bord

### For familier med barn
- Flytevester (obligatorisk for barn på vannet)
- Armringer og leker til stranden
- Insektsmiddel barn
- Ekstra sett klær per dag (barn blir våte!)
- Strikk og aktiviteter for regnværsdager

### Merk: Dette er inkludert i hytten
Våre hytter leverer: sengetøy, håndklær, oppvaskutstyr, kjøkkenapparater og TV. Du trenger ikke ta med dette.

Vi ønsker deg en fantastisk ferie!`,
      en: `## The Packing List: Everything You Need for a Perfect Camping Holiday

Whether you're staying in a cabin or at our campsite, good preparation is half the fun. Here is our complete packing list.

### General (cabins and camping)
- Sunscreen (Norwegian sun can be strong in July!)
- Swimwear and beach towels
- Sandals and footwear for rocky shores
- Mosquito repellent (especially in the evenings)
- Light windproof jacket
- Comfortable walking shoes for hikes

### Extra for camping guests
- Tent with mosquito net
- Sleeping bag suitable for summer temperatures
- Sleeping mat or air mattress
- Camping kitchen or BBQ equipment
- Camping chair and table

### For families with children
- Life jackets (compulsory for children on the water)
- Armbands and beach toys
- Children's insect repellent
- Extra set of clothes per day (children get wet!)
- Games and activities for rainy days

### Note: Included in the cabins
Our cabins provide: bed linen, towels, kitchen utensils, kitchen appliances and TV. You don't need to bring these.

We wish you a fantastic holiday!`,
    },
    author: "Tingsaker Familiecamping",
    publishedAt: "2026-04-20",
    category: { no: "Tips", en: "Tips" },
    image: "https://static.wixstatic.com/media/92b63b_8dab46cd20e54be9b28b4287f39dd604~mv2.jpg",
    readTime: 3,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
