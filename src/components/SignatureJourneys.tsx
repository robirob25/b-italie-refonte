"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Gift, Compass, Wine, Ticket } from "lucide-react";
import { SIGNATURE_COLLECTIONS, LINKS } from "@/data/content";

const EXTRA_EDITIONS = [
  {
    label: "Carnaval de Venise 2027",
    sub: "Édition Iconique · Places limitées",
    href: LINKS.carnavalVenise,
    icon: Ticket,
  },
  {
    label: "L'Escapade Fornarina",
    sub: "Édition Insolite · Charme secret",
    href: LINKS.fornarina,
    icon: Compass,
  },
  {
    label: "Barolo's Girls & Immersions",
    sub: "Voyages linguistiques & œnologiques",
    href: LINKS.barolosGirls,
    icon: Wine,
  },
  {
    label: "Nos Coffrets Cadeaux",
    sub: "Offrez un bout d'Italie sur-mesure",
    href: LINKS.coffrets,
    icon: Gift,
  },
];

export default function SignatureJourneys() {
  return (
    <section
      id="collections"
      className="relative border-t border-[#162F33]/8 bg-[#F2E9DC]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Monumental Brand Signature Feature */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 flex flex-col items-center rounded-[36px] border border-[#162F33]/10 bg-[#FBF7F0] px-6 py-12 text-center shadow-[0_24px_60px_-28px_rgba(22,47,51,0.18)] sm:py-16"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E86F5A]">
            Maison de voyages sur-mesure
          </span>
          <motion.img
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            src="./images/logo-vert.png"
            alt="B. Italie Travel"
            className="mt-6 h-16 w-auto object-contain sm:h-24 md:h-28"
          />
          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-10 bg-[#162F33]/20" />
            <p className="font-serif text-xl italic text-[#162F33]/80 sm:text-2xl">
              La Dolce Vita… au rythme de vos envies !
            </p>
            <span className="h-px w-10 bg-[#162F33]/20" />
          </div>
        </motion.div>

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F5A]">
              Nos Voyages Signature
            </p>
            <h2 className="font-serif text-4xl leading-[1.06] font-medium tracking-tight text-[#162F33] sm:text-5xl lg:text-[3.5rem]">
              Préparez votre prochain voyage grâce à nos offres pensées pour{" "}
              <span className="italic text-[#E86F5A]">toutes vos envies d&apos;Italie</span>.
            </h2>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={LINKS.voyagesSignature}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-[#162F33]/18 bg-[#FBF7F0] px-6 py-3.5 text-sm font-semibold text-[#162F33] shadow-sm transition-colors hover:border-[#162F33] hover:bg-[#162F33] hover:text-[#FBF7F0]"
          >
            <span>Voir toutes les collections</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* 3 Signature Editorial Cards */}
        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {SIGNATURE_COLLECTIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group flex flex-col overflow-hidden rounded-[32px] border border-[#162F33]/10 bg-[#FBF7F0] shadow-[0_20px_50px_-24px_rgba(22,47,51,0.22)] transition-shadow duration-500 hover:shadow-[0_32px_70px_-20px_rgba(22,47,51,0.3)]"
            >
              {/* Image Top */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#162F33]">
                <img
                  src={item.image}
                  alt={item.eyebrow}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#162F33]/70 via-transparent to-[#162F33]/20" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full bg-[#FBF7F0]/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#162F33] backdrop-blur-md">
                    {item.badge}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#162F33]/45 font-serif text-base italic text-[#FBF7F0] backdrop-blur-md">
                    {item.number}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: item.accentColor }}
                  >
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium leading-tight text-[#162F33]">
                    {item.title}{" "}
                    <span className="italic" style={{ color: item.accentColor }}>
                      {item.italicWord}
                    </span>
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#162F33]/78">
                    {item.description}
                  </p>
                  <p className="mt-3 text-sm italic leading-relaxed text-[#162F33]/62">
                    {item.secondaryText}
                  </p>
                </div>

                {/* Magnetic CTA */}
                <div className="mt-8 border-t border-[#162F33]/8 pt-5">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-full bg-[#162F33] px-6 py-3.5 text-sm font-semibold text-[#FBF7F0] transition-colors duration-300 group-hover:bg-[#E86F5A]"
                  >
                    <span>{item.cta}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Special Editions & Coffrets Strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXTRA_EDITIONS.map((ed, idx) => {
            const Icon = ed.icon;
            return (
              <motion.a
                key={ed.label}
                href={ed.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                whileHover={{ y: -3 }}
                className="group flex items-center gap-4 rounded-2xl border border-[#162F33]/10 bg-[#FBF7F0]/90 p-4 transition-all hover:border-[#E86F5A]/40 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#162F33]/6 text-[#162F33] transition-colors group-hover:bg-[#E86F5A] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#162F33] transition-colors group-hover:text-[#E86F5A]">
                    {ed.label}
                  </p>
                  <p className="truncate text-xs text-[#162F33]/60">{ed.sub}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#162F33]/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E86F5A]" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
