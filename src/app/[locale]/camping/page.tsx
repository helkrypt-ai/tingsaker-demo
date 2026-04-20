import { getTranslations } from "next-intl/server";
import { useTranslations, useLocale } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { Check, Tent, Zap, Car } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title:
      locale === "no"
        ? "Camping | Tingsaker Familiecamping"
        : "Camping | Tingsaker Family Camping",
    description:
      locale === "no"
        ? "150 oppstillingsplasser for telt, campingvogn og bobil i Lillesand. 4-stjernes camping med moderne fasiliteter."
        : "150 pitches for tents, caravans and motorhomes in Lillesand. 4-star camping with modern facilities.",
  };
}

const pitchTypes = [
  {
    name: { no: "Teltplass", en: "Tent pitch" },
    desc: { no: "Plass til telt på gressplen nær sjøen", en: "Space for tent on grass near the sea" },
    priceFrom: 350,
    priceHigh: 420,
    includes: [
      { no: "2 voksne inkludert", en: "2 adults included" },
      { no: "Tilgang til servicebygning", en: "Access to service building" },
      { no: "Gratis WiFi", en: "Free WiFi" },
    ],
  },
  {
    name: { no: "Vogn-/bobilplass (u/strøm)", en: "Caravan/motorhome (no electricity)" },
    desc: { no: "Hardpakket plass for campingvogn eller bobil", en: "Hard-standing pitch for caravan or motorhome" },
    priceFrom: 380,
    priceHigh: 460,
    includes: [
      { no: "2 voksne inkludert", en: "2 adults included" },
      { no: "Tilgang til servicebygning", en: "Access to service building" },
      { no: "Gratis WiFi", en: "Free WiFi" },
    ],
  },
  {
    name: { no: "Vogn-/bobilplass m/strøm (10A)", en: "Caravan/motorhome with electricity (10A)" },
    desc: { no: "Plass med 10 Ampere strømtilkobling", en: "Pitch with 10 Ampere electricity connection" },
    priceFrom: 440,
    priceHigh: 520,
    includes: [
      { no: "2 voksne inkludert", en: "2 adults included" },
      { no: "10A strøm inkludert", en: "10A electricity included" },
      { no: "Gratis WiFi", en: "Free WiFi" },
    ],
  },
  {
    name: { no: "Vogn-/bobilplass m/strøm (16A)", en: "Caravan/motorhome with electricity (16A)" },
    desc: { no: "Plass med 16 Ampere strømtilkobling – for større kjøretøy", en: "Pitch with 16 Ampere electricity connection – for larger vehicles" },
    priceFrom: 500,
    priceHigh: 600,
    includes: [
      { no: "2 voksne inkludert", en: "2 adults included" },
      { no: "16A strøm inkludert", en: "16A electricity included" },
      { no: "Gratis WiFi", en: "Free WiFi" },
    ],
  },
];

const extras = [
  { label: { no: "Ekstra voksen", en: "Extra adult" }, price: 40 },
  { label: { no: "Barn 3–15 år", en: "Child 3–15 years" }, price: 20 },
  { label: { no: "Ekstra telt", en: "Extra tent" }, price: 80 },
  { label: { no: "Kjæledyr", en: "Pet" }, price: 50 },
];

export default function CampingPage() {
  const t = useTranslations("camping");
  const locale = useLocale();

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        image="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1920&q=80"
      />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {[
              { icon: Tent, value: "150", label: { no: "Campingplasser", en: "Camping pitches" } },
              { icon: Zap, value: "10–16A", label: { no: "Strøm tilgjengelig", en: "Electricity available" } },
              { icon: Car, value: "1", label: { no: "Kjøretøy per plass", en: "Vehicle per pitch" } },
              { icon: Check, value: "4★", label: { no: "GreenKey-sertifisert", en: "GreenKey certified" } },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.value} className="bg-[var(--color-sand)] rounded-2xl p-5 text-center">
                  <Icon className="w-6 h-6 text-[var(--color-teal)] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-[var(--color-forest)]">{item.value}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {locale === "no" ? item.label.no : item.label.en}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pitch types */}
          <h2 className="font-heading text-2xl font-bold text-[var(--color-forest)] mb-6">
            {t("pitchTypes")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {pitchTypes.map((pitch, idx) => (
              <div key={idx} className="border border-[var(--color-border)] rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-[var(--color-forest)]">
                    {locale === "no" ? pitch.name.no : pitch.name.en}
                  </h3>
                  <div className="text-right">
                    <div className="text-lg font-bold text-[var(--color-teal)]">
                      {locale === "no" ? "Fra " : "From "}{pitch.priceFrom} NOK
                    </div>
                    <div className="text-xs text-gray-500">
                      {locale === "no" ? "per natt" : "per night"}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  {locale === "no" ? pitch.desc.no : pitch.desc.en}
                </p>
                <div className="space-y-1.5">
                  {pitch.includes.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="w-3.5 h-3.5 text-[var(--color-teal)] flex-shrink-0" />
                      {locale === "no" ? inc.no : inc.en}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Extras */}
          <div className="bg-[var(--color-sand)] rounded-2xl p-6 mb-14">
            <h3 className="font-semibold text-[var(--color-forest)] mb-4">
              {locale === "no" ? "Tillegg per natt" : "Additional charges per night"}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {extras.map((extra, idx) => (
                <div key={idx} className="bg-white rounded-xl p-3 text-center">
                  <div className="text-lg font-bold text-[var(--color-teal)]">{extra.price} NOK</div>
                  <div className="text-xs text-gray-600 mt-0.5">
                    {locale === "no" ? extra.label.no : extra.label.en}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="https://reservations.visbook.com/8274"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[var(--color-coral)] text-white font-semibold rounded-xl hover:bg-[var(--color-coral-light)] transition-colors"
            >
              {locale === "no" ? "Book campingplass" : "Book camping pitch"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
