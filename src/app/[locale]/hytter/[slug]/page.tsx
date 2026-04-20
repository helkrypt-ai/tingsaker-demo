import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { hytter, getHytteBySlug } from "@/data/hytter";
import { Check, Users, Bed, Maximize2, ArrowLeft, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return hytter.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const hytte = getHytteBySlug(slug);
  if (!hytte) return {};
  const name = locale === "no" ? hytte.name.no : hytte.name.en;
  return {
    title: `${name} | Tingsaker Familiecamping`,
    description: locale === "no" ? hytte.shortDescription.no : hytte.shortDescription.en,
  };
}

export default async function HytteSlugPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const hytte = getHytteBySlug(slug);
  if (!hytte) notFound();

  return <HytteDetail hytte={hytte} locale={locale} />;
}

function HytteDetail({
  hytte,
  locale,
}: {
  hytte: ReturnType<typeof getHytteBySlug> & object;
  locale: string;
}) {
  const t = useTranslations("cabins");
  const name = locale === "no" ? hytte!.name.no : hytte!.name.en;
  const description = locale === "no" ? hytte!.description.no : hytte!.description.en;
  const typeLabel =
    hytte!.type === "strand"
      ? locale === "no" ? "Strandhytte" : "Beachfront Cabin"
      : locale === "no" ? "Svaberghytte" : "Rocky Shore Cabin";

  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back link */}
        <Link
          href={`/${locale}/hytter`}
          className="inline-flex items-center gap-2 text-sm text-[var(--color-teal)] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          {locale === "no" ? "Alle hytter" : "All cabins"}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Images + Info */}
          <div className="lg:col-span-2">
            <div className="relative h-72 md:h-[420px] rounded-2xl overflow-hidden mb-4">
              <Image
                src={hytte!.image}
                alt={name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-[var(--color-teal)] text-white border-0">
                  {typeLabel}
                </Badge>
              </div>
            </div>

            {hytte!.images.length > 1 && (
              <div className="grid grid-cols-2 gap-4 mb-8">
                {hytte!.images.slice(1, 3).map((img, i) => (
                  <div key={i} className="relative h-40 rounded-xl overflow-hidden">
                    <Image src={img} alt={`${name} ${i + 2}`} fill className="object-cover" sizes="50vw" />
                  </div>
                ))}
              </div>
            )}

            <h1 className="font-heading text-3xl font-bold text-[var(--color-forest)] mb-3">
              {name}
            </h1>

            <div className="flex items-center gap-5 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[var(--color-teal)]" />
                {hytte!.maxGuests} {t("guests")}
              </div>
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-[var(--color-teal)]" />
                {hytte!.bedrooms} {t("bedrooms")}
              </div>
              <div className="flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4 text-[var(--color-teal)]" />
                {hytte!.sqm} {t("sqm")}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-8">{description}</p>

            <div>
              <h2 className="font-heading text-xl font-semibold text-[var(--color-forest)] mb-4">
                {t("features")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {hytte!.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 bg-[var(--color-teal)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[var(--color-teal)]" />
                    </div>
                    <span className="text-sm text-gray-700">
                      {locale === "no" ? feature.no : feature.en}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-[var(--color-border)] rounded-2xl p-6 shadow-sm">
              <div className="mb-5">
                <span className="text-sm text-gray-400">{t("from")}</span>
                <div className="text-3xl font-bold text-[var(--color-teal)]">
                  {hytte!.priceFrom.toLocaleString("no")} NOK
                </div>
                <span className="text-sm text-gray-500">{t("perNight")}</span>
              </div>

              <div className="bg-[var(--color-sand)] rounded-xl p-4 mb-5 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">{locale === "no" ? "Lavsesong" : "Low season"}</span>
                  <span className="font-medium">{hytte!.priceFrom.toLocaleString("no")} NOK</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{locale === "no" ? "Høysesong (juli)" : "High season (July)"}</span>
                  <span className="font-medium">{hytte!.priceHigh.toLocaleString("no")} NOK</span>
                </div>
              </div>

              <a
                href={hytte!.visBookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--color-coral)] hover:bg-[var(--color-coral-light)] text-white font-semibold rounded-xl transition-colors mb-3"
              >
                <ExternalLink className="w-4 h-4" />
                {t("bookCabin")}
              </a>

              <p className="text-xs text-gray-400 text-center">
                {locale === "no" ? "Booking via Visbook – sikker betaling" : "Booking via Visbook – secure payment"}
              </p>

              <div className="mt-5 pt-5 border-t border-[var(--color-border)] text-sm space-y-1.5 text-gray-600">
                <div className="flex gap-2">
                  <span>✓</span>
                  <span>{locale === "no" ? "Sengetøy og håndklær inkludert" : "Bed linen and towels included"}</span>
                </div>
                <div className="flex gap-2">
                  <span>✓</span>
                  <span>{locale === "no" ? "Gratis parkering og WiFi" : "Free parking and WiFi"}</span>
                </div>
                <div className="flex gap-2">
                  <span>✓</span>
                  <span>{locale === "no" ? "Innsjekk fra kl. 15:00" : "Check-in from 15:00"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
