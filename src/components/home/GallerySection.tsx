"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { useLocale } from "next-intl";
import { Camera } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    alt: { no: "Fjordutsikt fra terrassen", en: "Fjord view from the terrace" },
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80",
    alt: { no: "Hytte ved sjøen", en: "Cabin by the sea" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=600&q=80",
    alt: { no: "Barnefamilier på stranden", en: "Families on the beach" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    alt: { no: "Solnedgang over Lillesand", en: "Sunset over Lillesand" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&q=80",
    alt: { no: "Kajakkpadling i fjorden", en: "Kayaking in the fjord" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1471115853179-bb1d604434e0?w=600&q=80",
    alt: { no: "Morgenstemning på campingplassen", en: "Morning atmosphere at the campsite" },
    span: "col-span-1 row-span-1",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export function GallerySection() {
  const locale = useLocale();

  return (
    <section className="section-padding bg-[var(--color-mist)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-[var(--color-teal)] text-sm font-semibold uppercase tracking-widest mb-3"
          >
            <Camera className="w-4 h-4" />
            {locale === "no" ? "Bilder fra Tingsaker" : "Photos from Tingsaker"}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-4"
          >
            {locale === "no"
              ? "En sommer du aldri glemmer"
              : "A summer you'll never forget"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-base text-[var(--color-ink)]/70 max-w-xl mx-auto"
          >
            {locale === "no"
              ? "Fra soloppgang over fjorden til kvelder rundt bålet — Tingsaker er sommerens beste adresse på Sørlandet."
              : "From sunrise over the fjord to evenings around the campfire — Tingsaker is summer's best address on the Norwegian Riviera."}
          </motion.p>
        </div>

        {/* Mosaic grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 md:grid-cols-3 grid-rows-3 gap-3 md:gap-4 h-[420px] md:h-[560px] lg:h-[640px]"
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`${img.span} relative overflow-hidden rounded-2xl group cursor-pointer`}
            >
              <Image
                src={img.src}
                alt={locale === "no" ? img.alt.no : img.alt.en}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[var(--color-navy)]/0 group-hover:bg-[var(--color-navy)]/30 transition-all duration-400" />

              {/* Caption on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2">
                  <p className="text-xs font-medium text-[var(--color-navy)] leading-snug">
                    {locale === "no" ? img.alt.no : img.alt.en}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-10"
        >
          <a
            href="https://www.instagram.com/tingsakercamping"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ocean)] hover:text-[var(--color-teal)] transition-colors"
          >
            <span>
              {locale === "no"
                ? "Se alle bilder på Instagram"
                : "See all photos on Instagram"}
            </span>
            <span aria-hidden>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
