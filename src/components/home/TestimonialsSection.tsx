"use client";

import { useTranslations, useLocale } from "next-intl";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Anne Karine B.",
    location: { no: "Oslo", en: "Oslo" },
    rating: 5,
    text: {
      no: "Fantastisk camping! Vi har vært her tre somre på rad. Hyttene er romslige og rene, utsikten over fjorden er utrolig, og personalet er alltid hyggelig. Barna elsker lekeplassen og trampolinen.",
      en: "Fantastic campsite! We have been here three summers in a row. The cabins are spacious and clean, the fjord views are incredible, and the staff are always friendly. The children love the playground and trampoline.",
    },
    date: "Juli 2025",
  },
  {
    name: "Lars Erik H.",
    location: { no: "Bergen", en: "Bergen" },
    rating: 5,
    text: {
      no: "Perfekt beliggenhet og fantastiske fasiliteter. Hytten vår hadde direkte utsikt over sjøen og vi startet hver morgen med kaffe på terrassen. Absolutt verdt prisen!",
      en: "Perfect location and fantastic facilities. Our cabin had direct sea views and we started every morning with coffee on the terrace. Absolutely worth the price!",
    },
    date: "August 2025",
  },
  {
    name: "Marte T.",
    location: { no: "Stavanger", en: "Stavanger" },
    rating: 5,
    text: {
      no: "Vi leide kajak og utforsket hele skjærgården. Stedet er som skapt for en aktiv ferie. Servicebygningen var splitter ny og super ren. Kommer definitivt tilbake neste sommer!",
      en: "We rented kayaks and explored the whole archipelago. The place is made for an active holiday. The service building was brand new and super clean. Will definitely be back next summer!",
    },
    date: "Juni 2025",
  },
];

export function TestimonialsSection() {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <section className="section-padding bg-[var(--color-sand)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-forest)] mb-4">
            {t("testimonialsTitle")}
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-sm text-gray-500">
            {locale === "no" ? "4.8/5 basert på 200+ anmeldelser" : "4.8/5 based on 200+ reviews"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--color-border)]"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4 italic">
                &ldquo;{locale === "no" ? item.text.no : item.text.en}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm text-[var(--color-forest)]">{item.name}</p>
                  <p className="text-xs text-gray-400">
                    {locale === "no" ? item.location.no : item.location.en}
                  </p>
                </div>
                <span className="text-xs text-gray-400">{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
