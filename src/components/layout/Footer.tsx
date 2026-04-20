import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Anchor, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer className="bg-[var(--color-forest)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[var(--color-teal)] rounded-full flex items-center justify-center">
                <Anchor className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-heading font-bold text-lg leading-none">Tingsaker</div>
                <div className="text-xs text-white/60 mt-0.5">Familiecamping</div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              {locale === "no"
                ? "En perle på Sørlandet. Fire stjerner, GreenKey-sertifisert, og 16 moderne hytter ved sjøen."
                : "A gem on the Norwegian Riviera. Four stars, GreenKey certified, and 16 modern cabins by the sea."}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/tingsakercamping"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors text-sm font-bold"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="https://www.instagram.com/tingsakercamping"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors text-sm font-bold"
                aria-label="Instagram"
              >
                ig
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              {locale === "no" ? "Navigasjon" : "Navigation"}
            </h3>
            <ul className="space-y-2">
              {[
                { key: "cabins", href: "/hytter" },
                { key: "camping", href: "/camping" },
                { key: "facilities", href: "/fasiliteter" },
                { key: "attractions", href: "/attraksjoner" },
                { key: "faq", href: "/faq" },
                { key: "blog", href: "/blogg" },
              ].map((link) => (
                <li key={link.key}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {t(link.key as "cabins")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              {locale === "no" ? "Kontakt" : "Contact"}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--color-sea)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/70">
                  Tingsakerbakken 2<br />
                  4790 Lillesand
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--color-sea)] flex-shrink-0" />
                <a href="tel:+4737270421" className="text-sm text-white/70 hover:text-white transition-colors">
                  +47 37 27 04 21
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--color-sea)] flex-shrink-0" />
                <a href="mailto:post@tingsakercamping.no" className="text-sm text-white/70 hover:text-white transition-colors">
                  post@tingsakercamping.no
                </a>
              </li>
            </ul>
          </div>

          {/* Season & Book */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              {locale === "no" ? "Sesong 2026" : "Season 2026"}
            </h3>
            <p className="text-sm text-white/70 mb-2">
              {locale === "no" ? "Åpen: 11. april – 1. september" : "Open: 11 April – 1 September"}
            </p>
            <p className="text-sm text-white/70 mb-5">
              {locale === "no" ? "Alle fasiliteter tilgjengelig i juli" : "All facilities available in July"}
            </p>
            <a
              href="https://reservations.visbook.com/8274"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[var(--color-coral)] hover:bg-[var(--color-coral-light)] text-white text-sm font-medium rounded-lg transition-colors"
            >
              {locale === "no" ? "Book nå" : "Book now"}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Tingsaker Camping AS. {tf("rights")}.
          </p>
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/personvern`} className="text-sm text-white/40 hover:text-white/70 transition-colors">
              {tf("privacy")}
            </Link>
            <Link href={`/${locale}/vilkar`} className="text-sm text-white/40 hover:text-white/70 transition-colors">
              {tf("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
