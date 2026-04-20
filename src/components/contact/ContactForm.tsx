"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Send, CheckCircle } from "lucide-react";

export function ContactForm({ locale }: { locale: string }) {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="w-16 h-16 text-[var(--color-teal)] mb-4" />
        <h3 className="font-heading text-xl font-semibold text-[var(--color-forest)] mb-2">
          {locale === "no" ? "Meldingen er sendt!" : "Message sent!"}
        </h3>
        <p className="text-gray-600 text-sm">
          {locale === "no"
            ? "Vi svarer vanligvis innen 24 timer."
            : "We usually respond within 24 hours."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-forest)] mb-1.5">
            {t("name")} *
          </label>
          <input
            type="text"
            required
            className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)] transition-all"
            placeholder={locale === "no" ? "Ola Nordmann" : "John Smith"}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-forest)] mb-1.5">
            {t("email")} *
          </label>
          <input
            type="email"
            required
            className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)] transition-all"
            placeholder="din@epost.no"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--color-forest)] mb-1.5">
          {locale === "no" ? "Emne" : "Subject"}
        </label>
        <select className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)] transition-all bg-white">
          <option>{locale === "no" ? "Spørsmål om booking" : "Booking enquiry"}</option>
          <option>{locale === "no" ? "Spørsmål om hytter" : "Cabin enquiry"}</option>
          <option>{locale === "no" ? "Gruppebestilling" : "Group booking"}</option>
          <option>{locale === "no" ? "Annet" : "Other"}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--color-forest)] mb-1.5">
          {t("message")} *
        </label>
        <textarea
          required
          rows={5}
          className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)] transition-all resize-none"
          placeholder={
            locale === "no"
              ? "Skriv din melding her..."
              : "Write your message here..."
          }
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-teal)] hover:bg-[var(--color-teal-light)] text-white font-semibold rounded-xl transition-colors disabled:opacity-60"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send className="w-4 h-4" />
            {t("send")}
          </>
        )}
      </button>
    </form>
  );
}
