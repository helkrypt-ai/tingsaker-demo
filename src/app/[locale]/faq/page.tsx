import { useTranslations, useLocale } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title: locale === "no" ? "FAQ | Tingsaker Familiecamping" : "FAQ | Tingsaker Family Camping",
    description: locale === "no"
      ? "Svar på vanlige spørsmål om booking, hytter, camping, fasiliteter og praktisk informasjon."
      : "Answers to common questions about booking, cabins, camping, facilities and practical information.",
  };
}

export default function FaqPage() {
  const t = useTranslations("faq");
  const locale = useLocale();

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        image="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1920&q=80"
      />
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion locale={locale} />
        </div>
      </section>
    </>
  );
}
