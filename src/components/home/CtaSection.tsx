"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function CtaSection() {
  const t = useTranslations("home");

  return (
    <section className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg/v1/fill/w_1920,h_900,al_c,q_85/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg')",
        }}
      />
      <div className="absolute inset-0 bg-[var(--color-teal-dark)]/85" />

      <div className="relative z-10 max-w-3xl mx-auto text-center px-4 sm:px-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
          {t("ctaTitle")}
        </h2>
        <p className="text-lg text-white/80 mb-10">{t("ctaSubtitle")}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://reservations.visbook.com/8274"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--color-coral)] hover:bg-[var(--color-coral-light)] text-white font-semibold rounded-xl transition-all hover:scale-105 shadow-lg"
          >
            {t("ctaBook")}
          </a>
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white/15 backdrop-blur-sm border border-white/30 hover:bg-white/25 text-white font-semibold rounded-xl transition-all"
          >
            {t("ctaContact")}
          </Link>
        </div>
      </div>
    </section>
  );
}
