"use client";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";

const attractions = [
  {
    title: { no: "Lillesand sentrum", en: "Lillesand Town Centre" },
    desc: {
      no: "5 min gange – hvite trehus, kaikant, butikker og kafeer",
      en: "5 min walk – white wooden houses, quayside, shops and cafes",
    },
    distance: { no: "5 min gange", en: "5 min walk" },
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80",
  },
  {
    title: { no: "Dyreparken Kristiansand", en: "Dyreparken Kristiansand" },
    desc: {
      no: "15 min kjøring – Norges mest besøkte turistattraksjon med Abra Havn og Kardemomme By",
      en: "15 min drive – Norway's most visited tourist attraction with Abra Havn and Kardemomme By",
    },
    distance: { no: "15 min bil", en: "15 min drive" },
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
  },
  {
    title: { no: "Skjærgård og øyhopping", en: "Archipelago & Island Hopping" },
    desc: {
      no: "Lei kajak og utforsk de vakre holmene og skjærene rundt Lillesand",
      en: "Rent a kayak and explore the beautiful islets and skerries around Lillesand",
    },
    distance: { no: "Rett utenfor", en: "Right outside" },
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
  },
  {
    title: { no: "Sandholm fyr og sjøfartsmuseum", en: "Sandholm Lighthouse & Maritime Museum" },
    desc: {
      no: "Historisk fyr og interessant museum om kystfart og sjøfart på Sørlandet",
      en: "Historic lighthouse and interesting museum about coastal shipping and seafaring in southern Norway",
    },
    distance: { no: "15 min båt", en: "15 min boat" },
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
  },
];

export function AttractionsSection() {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-forest)] mb-4">
            {t("attractionsTitle")}
          </h2>
          <p className="text-lg text-gray-600">{t("attractionsSubtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {attractions.map((attr) => (
            <div
              key={attr.title.no}
              className="group rounded-2xl overflow-hidden border border-[var(--color-border)] hover:shadow-lg transition-all"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={attr.image}
                  alt={locale === "no" ? attr.title.no : attr.title.en}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute bottom-2 left-2">
                  <span className="bg-[var(--color-coral)] text-white text-xs px-2.5 py-1 rounded-full font-medium">
                    {locale === "no" ? attr.distance.no : attr.distance.en}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-[var(--color-forest)] mb-1.5 text-sm">
                  {locale === "no" ? attr.title.no : attr.title.en}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {locale === "no" ? attr.desc.no : attr.desc.en}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
