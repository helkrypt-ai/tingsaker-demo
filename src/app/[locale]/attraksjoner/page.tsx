import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { MapPin, Clock } from "lucide-react";

const attractions = [
  {
    name: { no: "Lillesand sentrum", en: "Lillesand Town Centre" },
    desc: {
      no: "Sjarmerende hvite trehus, kaikant, butikker, kafeer og restauranter. Perfekt for en rolig ettermiddag i det historiske sentrum av Norges sørligste kystby.",
      en: "Charming white wooden houses, quayside, shops, cafes and restaurants. Perfect for a relaxed afternoon in the historic centre of one of Norway's most beautiful coastal towns.",
    },
    distance: { no: "5 min gange", en: "5 min walk" },
    time: { no: "Hele sesongen", en: "All season" },
    image: "https://static.wixstatic.com/media/92b63b_140107f2fbe04e12b9178cba060fffc4~mv2.jpg",
    category: { no: "Byopplevelse", en: "Town experience" },
  },
  {
    name: { no: "Dyreparken Kristiansand", en: "Dyreparken Kristiansand" },
    desc: {
      no: "Norges mest besøkte turistattraksjon med Abra Havn, Kardemomme By og en fantastisk dyrepark med 150+ dyrearter. Et must for familier med barn i alle aldre.",
      en: "Norway's most visited tourist attraction with Abra Havn, Kardemomme By and a fantastic zoo with 150+ animal species. A must for families with children of all ages.",
    },
    distance: { no: "15 min bil", en: "15 min drive" },
    time: { no: "Sommersesong", en: "Summer season" },
    image: "https://static.wixstatic.com/media/92b63b_0c114cc597074b2da8a94bc034890ec6~mv2_d_4992_3328_s_4_2.jpg",
    category: { no: "Familie", en: "Family" },
  },
  {
    name: { no: "Skjærgårdskajak", en: "Archipelago Kayaking" },
    desc: {
      no: "Lei kajak hos oss og utforsk den vakre sørlanske skjærgården. Padle mellom holmer og skjær, finn hemmelige badeplasser og opplev kystnaturen fra vannet.",
      en: "Rent a kayak from us and explore the beautiful southern Norwegian archipelago. Paddle between islets and skerries, find hidden swimming spots and experience coastal nature from the water.",
    },
    distance: { no: "Rett utenfor", en: "Right outside" },
    time: { no: "Juni–august", en: "June–August" },
    image: "https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg",
    category: { no: "Aktivitet", en: "Activity" },
  },
  {
    name: { no: "Sandholm fyr", en: "Sandholm Lighthouse" },
    desc: {
      no: "Historisk fyr med flott utsikt. Ta en båttur til Sandholm og utforsk fyret og det lokale sjøfartsmuseet. En fin dagstur for hele familien.",
      en: "Historic lighthouse with great views. Take a boat trip to Sandholm and explore the lighthouse and local maritime museum. A lovely day trip for the whole family.",
    },
    distance: { no: "15 min båt", en: "15 min boat" },
    time: { no: "Sommersesong", en: "Summer season" },
    image: "https://static.wixstatic.com/media/92b63b_cde470bcbee3491ab0eae291dd3738dc~mv2.jpg",
    category: { no: "Kultur", en: "Culture" },
  },
  {
    name: { no: "Flørenesskogen naturreservat", en: "Flørenesskogen Nature Reserve" },
    desc: {
      no: "Vakker skog med merkede stier for turer i alle nivåer. Nydelig utsikt over fjorden, frodig natur og muligheter for bærplukking på sensommeren.",
      en: "Beautiful forest with marked trails for hikes of all levels. Lovely views over the fjord, lush nature and opportunities for berry picking in late summer.",
    },
    distance: { no: "5 min gange", en: "5 min walk" },
    time: { no: "Hele sesongen", en: "All season" },
    image: "https://static.wixstatic.com/media/92b63b_2be3f2fce42c481db88469e3b37d77de~mv2_d_6332_3194_s_4_2.jpeg",
    category: { no: "Natur", en: "Nature" },
  },
  {
    name: { no: "Risør og Arendal dagstur", en: "Risør and Arendal Day Trip" },
    desc: {
      no: "Ta en dagstur til de pittoreske byene Risør og Arendal – begge kjent for sin vakre trehusbygning og levende havnemiljø. Perfekt for en mer rolig utflukt.",
      en: "Take a day trip to the picturesque towns of Risør and Arendal – both known for their beautiful wooden houses and vibrant harbour atmosphere. Perfect for a more leisurely excursion.",
    },
    distance: { no: "30–45 min bil", en: "30–45 min drive" },
    time: { no: "Hele sesongen", en: "All season" },
    image: "https://static.wixstatic.com/media/92b63b_12b5b8eb67ec46fb90af7929618147cd~mv2.jpg",
    category: { no: "Dagstur", en: "Day trip" },
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title: locale === "no" ? "Attraksjoner | Tingsaker Familiecamping" : "Attractions | Tingsaker Family Camping",
  };
}

export default function AttraksjonerrPage() {
  const t = useTranslations("attractions");
  const locale = useLocale();

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        image="https://static.wixstatic.com/media/92b63b_0c114cc597074b2da8a94bc034890ec6~mv2_d_4992_3328_s_4_2.jpg"
      />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {attractions.map((attr) => (
              <div key={attr.name.no} className="group rounded-2xl overflow-hidden border border-[var(--color-border)] hover:shadow-lg transition-all">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={attr.image}
                    alt={locale === "no" ? attr.name.no : attr.name.en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[var(--color-teal)] text-white text-xs px-2.5 py-1 rounded-full font-medium">
                      {locale === "no" ? attr.category.no : attr.category.en}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-[var(--color-forest)] mb-2">
                    {locale === "no" ? attr.name.no : attr.name.en}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {locale === "no" ? attr.desc.no : attr.desc.en}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[var(--color-coral)]" />
                      {locale === "no" ? attr.distance.no : attr.distance.en}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[var(--color-coral)]" />
                      {locale === "no" ? attr.time.no : attr.time.en}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
