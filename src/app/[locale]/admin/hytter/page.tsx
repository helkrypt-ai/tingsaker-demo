"use client";

import { useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { Edit2, Eye, Star, Users } from "lucide-react";
import { hytter } from "@/data/hytter";

export default function AdminHytterPage() {
  const locale = useLocale();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--color-forest)]">Hytter</h1>
          <p className="text-sm text-gray-500 mt-1">{hytter.length} hytter totalt</p>
        </div>
        <span className="px-3 py-1.5 bg-[var(--color-teal)]/10 text-[var(--color-teal)] rounded-full text-xs font-medium">
          Booking via Visbook
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {hytter.map((hytte) => (
          <div key={hytte.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="relative h-40">
              <Image
                src={hytte.image}
                alt={hytte.name.no}
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-[var(--color-teal)] text-white text-xs px-2.5 py-1 rounded-full">
                  {hytte.type === "strand" ? "Strand" : "Svaberg"}
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-heading font-semibold text-[var(--color-forest)]">{hytte.name.no}</h3>
                <div className="text-sm font-bold text-[var(--color-teal)]">
                  {hytte.priceFrom.toLocaleString("no")}–{hytte.priceHigh.toLocaleString("no")} NOK
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {hytte.maxGuests} gjester
                </span>
                <span>{hytte.sqm} m²</span>
                <span>{hytte.bedrooms} soverom</span>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/${locale}/hytter/${hytte.slug}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Se side
                </Link>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--color-teal)] border border-[var(--color-teal)] rounded-lg hover:bg-[var(--color-teal)] hover:text-white transition-colors">
                  <Edit2 className="w-3.5 h-3.5" />
                  Rediger
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
