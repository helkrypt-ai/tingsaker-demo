"use client";

import { useTranslations, useLocale } from "next-intl";
import { Home, Tent, Star, Leaf } from "lucide-react";

export function StatsStrip() {
  const t = useTranslations("home");
  const locale = useLocale();

  const stats = [
    { icon: Home, value: "16", labelKey: "statsHytter" },
    { icon: Tent, value: "150", labelKey: "statsCamping" },
    { icon: Star, value: "4", labelKey: "statsStars" },
    { icon: Leaf, value: "", labelKey: "statsGreenKey" },
  ];

  return (
    <section className="bg-[var(--color-teal)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.labelKey}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  {stat.value && (
                    <div className="text-2xl font-heading font-bold leading-none">
                      {stat.value}
                    </div>
                  )}
                  <div className={`text-sm text-white/80 ${!stat.value ? "font-semibold" : ""}`}>
                    {t(stat.labelKey as "statsHytter")}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
