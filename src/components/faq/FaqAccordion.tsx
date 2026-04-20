"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems, faqCategories } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ locale }: { locale: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCategory("all")}
          className={cn(
            "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
            activeCategory === "all"
              ? "bg-[var(--color-teal)] text-white"
              : "bg-[var(--color-sand)] text-[var(--color-forest)] hover:bg-[var(--color-sand-dark)]"
          )}
        >
          {locale === "no" ? "Alle" : "All"}
        </button>
        {faqCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
              activeCategory === cat.id
                ? "bg-[var(--color-teal)] text-white"
                : "bg-[var(--color-sand)] text-[var(--color-forest)] hover:bg-[var(--color-sand-dark)]"
            )}
          >
            {locale === "no" ? cat.label.no : cat.label.en}
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="border border-[var(--color-border)] rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-[var(--color-sand)] transition-colors"
            >
              <span className="font-medium text-[var(--color-forest)] text-sm">
                {locale === "no" ? item.question.no : item.question.en}
              </span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-[var(--color-teal)] flex-shrink-0 transition-transform",
                  openId === item.id ? "rotate-180" : ""
                )}
              />
            </button>
            {openId === item.id && (
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed border-t border-[var(--color-border)] pt-3">
                {locale === "no" ? item.answer.no : item.answer.en}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
