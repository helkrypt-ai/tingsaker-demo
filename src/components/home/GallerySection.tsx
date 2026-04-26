"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { useLocale } from "next-intl";
import { Camera } from "lucide-react";

const galleryImages = [
  {
    src: "https://static.wixstatic.com/media/92b63b_2be3f2fce42c481db88469e3b37d77de~mv2_d_6332_3194_s_4_2.jpeg",
    alt: { no: "Panoramautsikt over Tingsaker Familiecamping og fjorden", en: "Panoramic view of Tingsaker Familiecamping and the fjord" },
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://static.wixstatic.com/media/92b63b_a66fa1746f5d49c5a25f5db778b9e156~mv2.jpeg",
    alt: { no: "Strandhytter ved sjøen på Tingsaker", en: "Beach cabins by the sea at Tingsaker" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://static.wixstatic.com/media/92b63b_fc30444fe7a94f3d85915a6d8cc99a64~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_85/92b63b_fc30444fe7a94f3d85915a6d8cc99a64~mv2.jpg",
    alt: { no: "Fugleperspektiv over Tingsaker Familiecamping og marinaen", en: "Bird's eye view of Tingsaker Family Camping and marina" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://static.wixstatic.com/media/92b63b_6ae91ab78a4b4d12a5016cb55b4412be~mv2_d_4032_1960_s_2.jpg/v1/fill/w_1920,h_960,al_c,q_85/92b63b_6ae91ab78a4b4d12a5016cb55b4412be~mv2_d_4032_1960_s_2.jpg",
    alt: { no: "Brygge og stille fjord ved Tingsaker om sommeren", en: "Pier and calm fjord at Tingsaker in summer" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://static.wixstatic.com/media/92b63b_d192fbe3911d413db1c0793c5a4a7ff0~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_85/92b63b_d192fbe3911d413db1c0793c5a4a7ff0~mv2.jpg",
    alt: { no: "Gjester nyter strand og sommer på Tingsaker", en: "Guests enjoying beach and summer at Tingsaker" },
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://static.wixstatic.com/media/92b63b_8dab46cd20e54be9b28b4287f39dd604~mv2.jpg",
    alt: { no: "Campinggjester nyter friluftslivet på Tingsaker", en: "Camping guests enjoying the outdoors at Tingsaker" },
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
