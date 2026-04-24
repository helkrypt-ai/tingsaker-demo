"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ChevronDown, Star, Leaf } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
  }),
};

export function HeroSection() {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            "url('https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg/v1/fill/w_1920,h_900,al_c,q_85/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg')",
          transform: "scale(1.04)",
        }}
      />

      {/* Multi-layer gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-navy)]/75 via-[var(--color-navy)]/40 to-[var(--color-navy)]/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-navy)]/30 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-24">

        {/* Trust badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-3 bg-white/12 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5 mb-8"
        >
          <div className="flex items-center gap-1">
            {[1,2,3,4].map((i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[var(--color-sand)] text-[var(--color-sand)]" />
            ))}
          </div>
          <span className="w-px h-4 bg-white/25" />
          <Leaf className="w-3.5 h-3.5 text-[var(--color-teal)]" />
          <span className="text-sm text-white/90 font-medium">
            {locale === "no" ? "GreenKey-sertifisert" : "GreenKey Certified"}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={0.12}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05] tracking-tight"
        >
          {locale === "no" ? (
            <>
              Sommer ved sjøen
              <br />
              <span className="text-[var(--color-sand)]">i Lillesand</span>
            </>
          ) : (
            <>
              Summer by the sea
              <br />
              <span className="text-[var(--color-sand)]">in Lillesand</span>
            </>
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={0.24}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {t("heroSubtitle")}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={0.36}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/hytter"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-teal)] hover:bg-[var(--color-teal-light)] text-white font-semibold rounded-full text-base transition-all duration-200 hover:scale-105 shadow-lg shadow-[var(--color-teal)]/30"
          >
            {t("heroBook")}
          </Link>
          <Link
            href="/camping"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/12 backdrop-blur-sm border border-white/30 hover:bg-white/22 text-white font-semibold rounded-full text-base transition-all duration-200"
          >
            {t("heroCamping")}
          </Link>
        </motion.div>

        {/* Quick info strip */}
        <motion.div
          custom={0.48}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {[
            { label: locale === "no" ? "16 hytter ved sjøen" : "16 cabins by the sea" },
            { label: locale === "no" ? "5 min til sentrum" : "5 min to town" },
            { label: locale === "no" ? "15 min til Dyreparken" : "15 min to Dyreparken" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)]" />
              <span className="text-sm text-white/70">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
