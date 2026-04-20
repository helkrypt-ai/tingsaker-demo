import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  Waves,
  Star,
  Anchor,
  TreePine,
  Utensils,
  Wifi,
  Car,
  Baby,
  Fish,
  Leaf,
} from "lucide-react";
import { hytter } from "@/data/hytter";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsStrip } from "@/components/home/StatsStrip";
import { CabinCard } from "@/components/home/CabinCard";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { AttractionsSection } from "@/components/home/AttractionsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CtaSection } from "@/components/home/CtaSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title:
      locale === "no"
        ? "Tingsaker Familiecamping | Hytter og camping i Lillesand"
        : "Tingsaker Family Camping | Cabins and camping in Lillesand",
    description:
      locale === "no"
        ? "Opplev sommer ved sjøen på Tingsaker Familiecamping i Lillesand. 16 moderne hytter, 150 campingplasser, 5 min fra sentrum og 15 min fra Dyreparken."
        : "Experience summer by the sea at Tingsaker Family Camping in Lillesand. 16 modern cabins, 150 camping pitches, 5 min from town and 15 min from Dyreparken.",
    openGraph: {
      title: "Tingsaker Familiecamping",
      description:
        locale === "no"
          ? "Hytter og camping i Lillesand – en perle på Sørlandet"
          : "Cabins and camping in Lillesand – a gem on the Norwegian Riviera",
      images: [
        {
          url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <CabinPreviewSection />
      <FacilitiesSection />
      <AttractionsSection />
      <GallerySection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}

function CabinPreviewSection() {
  const t = useTranslations("home");
  const locale = useLocale();
  const featured = hytter.slice(0, 3);

  return (
    <section className="section-padding bg-white" id="hytter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-forest)] mb-4">
            {t("cabinsTitle")}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t("cabinsSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featured.map((hytte) => (
            <CabinCard key={hytte.id} hytte={hytte} locale={locale} />
          ))}
        </div>

        <div className="text-center">
          <Link
            href={`/${locale}/hytter`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-teal)] text-white rounded-xl font-medium hover:bg-[var(--color-teal-light)] transition-colors"
          >
            {t("cabinsViewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
