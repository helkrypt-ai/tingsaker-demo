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
        image="https://static.wixstatic.com/media/92b63b_140107f2fbe04e12b9178cba060fffc4~mv2.jpg"
      />
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion locale={locale} />
        </div>
      </section>
    </>
  );
}
