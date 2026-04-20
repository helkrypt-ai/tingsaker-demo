import { getTranslations } from "next-intl/server";
import { useTranslations, useLocale } from "next-intl";
import { hytter } from "@/data/hytter";
import { CabinCard } from "@/components/home/CabinCard";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title:
      locale === "no"
        ? "Hytter | Tingsaker Familiecamping"
        : "Cabins | Tingsaker Family Camping",
    description:
      locale === "no"
        ? "16 moderne hytter med panoramautsikt over Tingsakerfjorden. Strand- og svaberghytter for 4–6 gjester. Alt inkludert."
        : "16 modern cabins with panoramic views over Tingsakerfjorden. Beachfront and rocky shore cabins for 4–6 guests. All inclusive.",
  };
}

export default function HytterPage() {
  const t = useTranslations("cabins");
  const locale = useLocale();

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        image="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1920&q=80"
      />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Info strip */}
          <div className="bg-[var(--color-sand)] rounded-2xl p-5 mb-10 flex flex-wrap items-center gap-4 justify-between">
            <div>
              <p className="font-semibold text-[var(--color-forest)]">
                {locale === "no" ? "16 hytter tilgjengelig – 45 m² – 4–6 gjester" : "16 cabins available – 45 m² – 4–6 guests"}
              </p>
              <p className="text-sm text-gray-600 mt-0.5">
                {locale === "no" ? "Alle hytter inkluderer sengetøy, WiFi, TV og fullt utstyrt kjøkken." : "All cabins include bed linen, WiFi, TV and fully equipped kitchen."}
              </p>
            </div>
            <a
              href="https://reservations.visbook.com/8274"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[var(--color-coral)] text-white rounded-xl text-sm font-semibold hover:bg-[var(--color-coral-light)] transition-colors"
            >
              {locale === "no" ? "Sjekk tilgjengelighet" : "Check availability"}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {hytter.map((hytte) => (
              <CabinCard key={hytte.id} hytte={hytte} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
