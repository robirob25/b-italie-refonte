"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Calendar, Star, MapPin } from "lucide-react";
import { LINKS } from "@/data/content";

const MARQUEE_ITEMS = [
  "Dolce Vita",
  "Prendre le temps",
  "Mangiar Bene",
  "Savourer",
  "Occhi Aperti",
  "S'émerveiller",
  "Rome · Florence · Venise · Toscane · Ligurie",
  "Voyages sur-mesure",
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mainImgY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const floatCardY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const pillY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden pt-28 pb-0 sm:pt-36"
    >
      {/* Subtle Mediterranean Ambient Sun Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(232,111,90,0.16)_0%,rgba(244,201,93,0.08)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(45,110,126,0.11)_0%,transparent_70%)] blur-2xl"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="relative z-10 lg:col-span-6">
            {/* Hero Brand Crest — Official Logo Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex flex-col items-start gap-3"
            >
              <img
                src="./images/logo-vert.png"
                alt="B. Italie Travel"
                className="h-14 w-auto object-contain sm:h-16"
              />
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F5A]">
                <span className="h-px w-8 bg-[#E86F5A]" />
                <span>La Dolce Vita... au rythme de vos envies</span>
              </p>
            </motion.div>

            {/* Giant Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.9rem] leading-[1.02] font-medium tracking-[-0.025em] text-[#162F33] sm:text-6xl xl:text-[4.55rem]"
            >
              Offrez-vous{" "}
              <span className="italic font-normal text-[#E86F5A]">
                l&apos;expérience italienne
              </span>{" "}
              dont vous avez toujours rêvé.
            </motion.h1>

            {/* Subcopy */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#162F33]/75 sm:text-lg"
            >
              Chez <strong className="font-semibold text-[#162F33]">B. Italie Travel</strong>,
              nous ne créons pas simplement des voyages : nous imaginons ensemble des{" "}
              <span className="underline decoration-[#E86F5A]/50 decoration-2 underline-offset-4">
                expériences rares et élégantes
              </span>
              , loin des itinéraires impersonnels, au cœur d&apos;une Italie plus intime et plus inspirante.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={LINKS.calendly}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#162F33] px-7 py-4 text-sm font-semibold text-[#FBF7F0] shadow-[0_16px_36px_-10px_rgba(22,47,51,0.45)] transition-colors hover:bg-[#E86F5A]"
              >
                <Calendar className="h-4 w-4 text-[#F4C95D] transition-colors group-hover:text-white" />
                <span>Réserver un appel découverte</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full border border-[#162F33]/18 bg-white/70 px-7 py-4 text-sm font-semibold text-[#162F33] backdrop-blur-md transition-colors hover:border-[#E86F5A] hover:text-[#E86F5A]"
              >
                <span>Découvrir nos voyages</span>
              </motion.a>
            </motion.div>

            {/* Trust Row — Authentic Portrait + 5/5 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#162F33]/10 pt-7"
            >
              <div className="flex items-center gap-3">
                <img
                  src="./images/sandrine-ferri.jpeg"
                  alt="Sandrine Ferri"
                  className="h-11 w-11 rounded-full border-2 border-[#FBF7F0] object-cover shadow-sm"
                />
                <div className="text-xs leading-snug text-[#162F33]/75">
                  <p className="font-semibold text-[#162F33]">Créé par Sandrine Ferri</p>
                  <p>20 ans d&apos;amour &amp; d&apos;adresses en Italie</p>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-[#162F33]/12 sm:block" />

              <a href="#avis" className="group flex items-center gap-2.5">
                <div className="flex items-center gap-0.5 text-[#E86F5A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <div className="text-xs leading-snug">
                  <p className="font-bold text-[#162F33] transition-colors group-hover:text-[#E86F5A]">
                    Noté 5 / 5
                  </p>
                  <p className="text-[#162F33]/60">Clients satisfaits</p>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Right Living Collage Stage */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Primary Arch Frame — Florence Sunset */}
              <motion.div
                style={{ y: mainImgY }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative ml-auto w-[88%] overflow-hidden rounded-t-[180px] rounded-b-[36px] border border-[#162F33]/10 bg-[#162F33] shadow-[0_32px_70px_-20px_rgba(22,47,51,0.3)] sm:w-[82%]"
              >
                <div className="aspect-[4/4.7] w-full overflow-hidden">
                  <img
                    src="./images/firenze-mia.jpg"
                    alt="Coucher de soleil sur le Duomo de Florence"
                    className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#162F33]/85 via-[#162F33]/25 to-transparent p-6 pt-16 text-[#FBF7F0]">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4C95D]">
                    <MapPin className="h-3.5 w-3.5" />
                    Firenze Mia · Toscane
                  </p>
                  <p className="mt-1 font-serif text-2xl italic">
                    L&apos;heure dorée sur le Duomo
                  </p>
                </div>
              </motion.div>

              {/* Floating Postcard — Vues de Rome */}
              <motion.div
                style={{ y: floatCardY }}
                initial={{ opacity: 0, x: -30, rotate: -6 }}
                animate={{ opacity: 1, x: 0, rotate: -3 }}
                transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ rotate: 0, scale: 1.04 }}
                className="absolute -bottom-6 left-0 z-20 w-[44%] overflow-hidden rounded-3xl border-4 border-[#FBF7F0] bg-white shadow-[0_24px_50px_-12px_rgba(22,47,51,0.3)] sm:w-[40%]"
              >
                <div className="aspect-[3/3.7] overflow-hidden">
                  <img
                    src="./images/vues-rome.jpg"
                    alt="Vues de Rome au crépuscule"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between bg-[#FBF7F0] px-3.5 py-2.5">
                  <span className="font-serif text-sm font-semibold italic text-[#162F33]">
                    Roma Eterna
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E86F5A]">
                    Italia
                  </span>
                </div>
              </motion.div>

              {/* Rotating Italian Stamp Seal */}
              <motion.div
                style={{ y: pillY }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="absolute top-6 left-2 z-20 hidden h-28 w-28 items-center justify-center rounded-full border border-[#162F33]/10 bg-[#FBF7F0]/92 shadow-xl backdrop-blur-md sm:flex"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="animate-slow-spin h-24 w-24 text-[#162F33]"
                >
                  <defs>
                    <path
                      id="circlePath"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="10.2"
                    fontWeight="600"
                    letterSpacing="2.4"
                  >
                    <textPath href="#circlePath">
                      BEL PAESE • SUR MESURE • DOLCE VITA •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute font-serif text-2xl font-bold italic text-[#E86F5A]">
                  B.
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Infinite Marquee Ticker */}
      <div className="mt-20 border-y border-[#162F33]/10 bg-[#162F33] py-4 text-[#FBF7F0] sm:mt-24">
        <div className="overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={idx} className="flex items-center gap-10">
                <span
                  className={
                    idx % 2 === 0
                      ? "font-serif text-2xl italic tracking-wide text-[#FBF7F0] sm:text-3xl"
                      : "text-xs font-semibold uppercase tracking-[0.25em] text-[#F4C95D]"
                  }
                >
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#E86F5A]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
