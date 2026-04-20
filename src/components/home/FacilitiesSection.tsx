"use client";

import { useTranslations, useLocale } from "next-intl";
import {
  Wifi,
  ShowerHead,
  UtensilsCrossed,
  Waves,
  Car,
  Baby,
  Fish,
  TreePine,
} from "lucide-react";

const facilities = [
  {
    icon: Wifi,
    label: { no: "Gratis WiFi", en: "Free WiFi" },
    desc: { no: "I hele området", en: "Throughout the area" },
  },
  {
    icon: ShowerHead,
    label: { no: "Moderne bad", en: "Modern bathrooms" },
    desc: { no: "Ny servicebygning (2024)", en: "New service building (2024)" },
  },
  {
    icon: UtensilsCrossed,
    label: { no: "Kiosk & matservering", en: "Kiosk & food service" },
    desc: { no: "Lokale råvarer", en: "Local ingredients" },
  },
  {
    icon: Waves,
    label: { no: "Bading & strand", en: "Swimming & beach" },
    desc: { no: "Sandstrand og svaberg", en: "Sandy beach and rock swimming" },
  },
  {
    icon: Car,
    label: { no: "Gratis parkering", en: "Free parking" },
    desc: { no: "1 plass per hytte", en: "1 space per cabin" },
  },
  {
    icon: Baby,
    label: { no: "Barnevennlig", en: "Family friendly" },
    desc: { no: "Lekeplass og hoppeborg", en: "Playground and bouncy castle" },
  },
  {
    icon: Fish,
    label: { no: "Fiske & bådleie", en: "Fishing & boat rental" },
    desc: { no: "Kajak, SUP, robåt", en: "Kayak, SUP, rowing boat" },
  },
  {
    icon: TreePine,
    label: { no: "Turer i naturen", en: "Nature trails" },
    desc: { no: "3+ merkede stier", en: "3+ marked trails" },
  },
];

export function FacilitiesSection() {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <section className="section-padding bg-[var(--color-sand)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-forest)] mb-4">
            {t("facilitiesTitle")}
          </h2>
          <p className="text-lg text-gray-600">{t("facilitiesSubtitle")}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {facilities.map((facility) => {
            const Icon = facility.icon;
            return (
              <div
                key={facility.label.no}
                className="bg-white rounded-2xl p-5 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[var(--color-teal)]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-[var(--color-teal)]" />
                </div>
                <h3 className="font-semibold text-[var(--color-forest)] text-sm mb-1">
                  {locale === "no" ? facility.label.no : facility.label.en}
                </h3>
                <p className="text-xs text-gray-500">
                  {locale === "no" ? facility.desc.no : facility.desc.en}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
