"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Users, Bed, Maximize2 } from "lucide-react";
import { Hytte } from "@/data/hytter";
import { Badge } from "@/components/ui/badge";

export function CabinCard({ hytte, locale }: { hytte: Hytte; locale: string }) {
  const t = useTranslations("cabins");
  const name = locale === "no" ? hytte.name.no : hytte.name.en;
  const description =
    locale === "no" ? hytte.shortDescription.no : hytte.shortDescription.en;
  const typeLabel =
    hytte.type === "strand"
      ? locale === "no"
        ? "Strandhytte"
        : "Beachfront"
      : locale === "no"
      ? "Svaberghytte"
      : "Rocky Shore";

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--color-border)] hover:shadow-lg transition-all duration-300">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={hytte.image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <Badge className="bg-[var(--color-teal)] text-white border-0 text-xs">
            {typeLabel}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-heading text-xl font-semibold text-[var(--color-forest)] mb-2">
          {name}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>
              {hytte.maxGuests} {t("guests")}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4" />
            <span>
              {hytte.bedrooms} {t("bedrooms")}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4" />
            <span>
              {hytte.sqm} {t("sqm")}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400">{t("from")}</span>
            <div className="text-xl font-bold text-[var(--color-teal)]">
              {hytte.priceFrom.toLocaleString("no")}{" "}
              <span className="text-sm font-normal text-gray-500">NOK</span>
            </div>
            <span className="text-xs text-gray-400">{t("perNight")}</span>
          </div>

          <div className="flex gap-2">
            <Link
              href={{ pathname: "/hytter/[slug]", params: { slug: hytte.slug } }}
              className="px-4 py-2 text-sm font-medium text-[var(--color-teal)] border border-[var(--color-teal)] rounded-lg hover:bg-[var(--color-teal)] hover:text-white transition-colors"
            >
              {locale === "no" ? "Les mer" : "Details"}
            </Link>
            <a
              href={hytte.visBookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium bg-[var(--color-coral)] text-white rounded-lg hover:bg-[var(--color-coral-light)] transition-colors"
            >
              {t("bookCabin")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
