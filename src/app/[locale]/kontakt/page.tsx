import { useTranslations, useLocale } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title: locale === "no" ? "Kontakt | Tingsaker Familiecamping" : "Contact | Tingsaker Family Camping",
  };
}

export default function KontaktPage() {
  const t = useTranslations("contact");
  const locale = useLocale();

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        image="https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg"
      />

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-[var(--color-forest)] mb-8">
                {locale === "no" ? "Finn oss" : "Find us"}
              </h2>

              <div className="space-y-6 mb-10">
                {[
                  {
                    icon: MapPin,
                    label: t("address"),
                    value: "Tingsakerbakken 2\n4790 Lillesand",
                    href: "https://maps.google.com/?q=Tingsakerbakken+2,+4790+Lillesand",
                  },
                  {
                    icon: Phone,
                    label: t("phone"),
                    value: "+47 37 27 04 21",
                    href: "tel:+4737270421",
                  },
                  {
                    icon: Mail,
                    label: t("email"),
                    value: "post@tingsakercamping.no",
                    href: "mailto:post@tingsakercamping.no",
                  },
                  {
                    icon: Clock,
                    label: t("season"),
                    value: locale === "no" ? "11. april – 1. september 2026" : "11 April – 1 September 2026",
                    href: null,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[var(--color-teal)]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[var(--color-teal)]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-[var(--color-forest)] hover:text-[var(--color-teal)] transition-colors whitespace-pre-line"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-[var(--color-forest)] whitespace-pre-line">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden h-64 bg-[var(--color-sand)] flex items-center justify-center">
                <a
                  href="https://maps.google.com/?q=Tingsakerbakken+2,+4790+Lillesand"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 text-[var(--color-teal)] hover:underline"
                >
                  <MapPin className="w-10 h-10" />
                  <span className="text-sm font-medium">
                    {locale === "no" ? "Åpne i Google Maps" : "Open in Google Maps"}
                  </span>
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-[var(--color-forest)] mb-8">
                {t("sendMessage")}
              </h2>
              <ContactForm locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
