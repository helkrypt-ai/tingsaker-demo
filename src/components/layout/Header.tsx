"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Menu, X, Globe, Anchor } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";

type NavKey = "cabins" | "camping" | "facilities" | "attractions" | "blog" | "contact";

type AppPathname =
  | "/"
  | "/hytter"
  | "/camping"
  | "/fasiliteter"
  | "/attraksjoner"
  | "/blogg"
  | "/kontakt";

const navLinks: { key: NavKey; href: AppPathname }[] = [
  { key: "cabins", href: "/hytter" },
  { key: "camping", href: "/camping" },
  { key: "facilities", href: "/fasiliteter" },
  { key: "attractions", href: "/attraksjoner" },
  { key: "blog", href: "/blogg" },
  { key: "contact", href: "/kontakt" },
];

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const otherLocale = locale === "no" ? "en" : "no";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--color-border)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[var(--color-teal)] rounded-full flex items-center justify-center">
              <Anchor className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={cn(
                  "font-heading font-bold text-lg leading-none transition-colors",
                  scrolled ? "text-[var(--color-forest)]" : "text-white"
                )}
              >
                Tingsaker
              </span>
              <span
                className={cn(
                  "text-xs font-medium tracking-wide transition-colors",
                  scrolled ? "text-[var(--color-teal)]" : "text-white/80"
                )}
              >
                Familiecamping
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  scrolled
                    ? "text-[var(--color-forest)] hover:text-[var(--color-teal)] hover:bg-[var(--color-sand)]"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                )}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/"
              locale={otherLocale as "no" | "en"}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                scrolled
                  ? "text-[var(--color-forest)] hover:bg-[var(--color-sand)]"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              )}
            >
              <Globe className="w-4 h-4" />
              <span>{otherLocale === "no" ? "NO" : "EN"}</span>
            </Link>
            <a
              href="https://reservations.visbook.com/8274"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[var(--color-coral)] hover:bg-[var(--color-coral-light)] text-white text-sm font-medium rounded-lg transition-colors"
            >
              {t("bookNow")}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors",
              scrolled ? "text-[var(--color-forest)]" : "text-white"
            )}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-[var(--color-border)]">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-[var(--color-forest)] hover:bg-[var(--color-sand)] transition-colors"
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-3 border-t border-[var(--color-border)]">
              <Link
                href="/"
                locale={otherLocale as "no" | "en"}
                onClick={() => setOpen(false)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-[var(--color-forest)] hover:bg-[var(--color-sand)]"
              >
                <Globe className="w-4 h-4" />
                {otherLocale === "no" ? "Norsk" : "English"}
              </Link>
              <a
                href="https://reservations.visbook.com/8274"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center px-4 py-2 bg-[var(--color-coral)] hover:bg-[var(--color-coral-light)] text-white text-sm font-medium rounded-lg transition-colors"
              >
                {t("bookNow")}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
