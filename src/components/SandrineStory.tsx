"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { LINKS } from "@/data/content";

const STEPS = [
  {
    num: "01",
    title: "Rendez-vous découverte",
    desc: "Nous prenons le temps d'échanger sur vos envies, votre rythme et vos rêves d'Italie.",
  },
  {
    num: "02",
    title: "Vision & devis sur-mesure",
    desc: "Vous repartez avec une première vision de votre futur voyage et un devis clair.",
  },
  {
    num: "03",
    title: "L'envie de faire vos valises",
    desc: "Adresses choisies avec exigence, réservations gérées et assistance 24/7.",
  },
];

export default function SandrineStory() {
  return (
    <section
      id="sandrine"
      className="relative overflow-hidden bg-[#162F33] py-24 text-[#FBF7F0] sm:py-32"
    >
      {/* Ambient Warm Mediterranean Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(232,111,90,0.18)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(244,201,93,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Composition — Sandrine Portrait & Porto Venere */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Main Portrait Card */}
              <div className="relative overflow-hidden rounded-t-[160px] rounded-b-[32px] border border-white/15 bg-[#1F4147] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.5)]">
                <div className="aspect-[4/4.6] overflow-hidden">
                  <img
                    src="./images/sandrine-ferri.jpeg"
                    alt="Sandrine Ferri — Fondatrice de B. Italie Travel"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#162F33]/95 via-[#162F33]/40 to-transparent p-6 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F4C95D]">
                    Fondatrice &amp; Travel Designer
                  </p>
                  <p className="mt-1 font-serif text-3xl italic text-[#FBF7F0]">
                    Piacere ! Sono Sandrine
                  </p>
                </div>
              </div>

              {/* Floating Secondary Travel Snapshot */}
              <motion.div
                initial={{ opacity: 0, x: 24, rotate: 4 }}
                whileInView={{ opacity: 1, x: 0, rotate: 3 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.2 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="absolute -right-4 -bottom-8 hidden w-48 overflow-hidden rounded-2xl border-4 border-[#162F33] bg-[#FBF7F0] shadow-2xl sm:block"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="./images/porto-venere.jpg"
                    alt="Sandrine à Porto Venere, Ligurie"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 text-[11px] font-semibold text-[#162F33]">
                  Porto Venere · Ligurie
                </div>
              </motion.div>

              {/* 20+ Years Floating Editorial Note */}
              <motion.div
                initial={{ opacity: 0, y: -14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="absolute top-6 -left-3 rounded-2xl border border-white/15 bg-[#162F33]/88 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-6"
              >
                <p className="font-serif text-3xl font-semibold text-[#F4C95D]">20+ ans</p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#FBF7F0]/75">
                  Sur les routes du Bel Paese
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Editorial Storytelling Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F4C95D]">
                <span className="h-px w-8 bg-[#F4C95D]" />
                <span>Votre créatrice d&apos;expériences italiennes</span>
              </p>

              <h2 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#FBF7F0] sm:text-5xl">
                Et si votre plus beau voyage en Italie commençait par{" "}
                <span className="italic text-[#F28D7B]">une conversation</span> ?
              </h2>

              <div className="mt-7 space-y-4 text-base leading-relaxed text-[#FBF7F0]/80">
                <p>
                  Fondatrice du média <strong className="text-white">B. Italie – Le Blog</strong> et
                  amoureuse depuis toujours du <em className="font-serif text-lg text-[#F4C95D]">Bel Paese</em>,
                  je parcours depuis plus de vingt ans l&apos;Italie, ses routes escarpées, ses villages
                  et ses vignobles. J&apos;y ai tissé des liens précieux avec des hôteliers, des artisans,
                  des producteurs et des guides qui font battre le cœur de la destination.
                </p>
                <p>
                  Imaginez un <em className="font-serif text-lg text-[#F28D7B]">aperitivo</em> face au
                  soleil couchant au cœur des Cinq Terres, une table confidentielle où le chef revisite
                  les recettes de son enfance, une rencontre avec un artisan qui perpétue un savoir-faire
                  transmis depuis plusieurs générations ou un hébergement choisi autant pour son caractère
                  que pour l&apos;histoire qu&apos;il raconte.
                </p>
                <p className="text-[#FBF7F0]/90">
                  Vous rêvez d&apos;un séjour romantique, d&apos;un voyage gastronomique, d&apos;une escapade
                  en famille, d&apos;une célébration particulière ou simplement de vivre votre Dolce Vita ?{" "}
                  <strong className="font-semibold text-[#F4C95D]">Commençons par en parler !</strong>
                </p>
              </div>

              {/* 3-Step Glass Cards */}
              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {STEPS.map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-[#F28D7B]/40"
                  >
                    <span className="font-serif text-xl italic text-[#E86F5A]">
                      {step.num}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-[#FBF7F0]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FBF7F0]/65">
                      {step.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Primary Calendly CTA */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={LINKS.calendly}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#E86F5A] px-8 py-4 text-sm font-semibold text-[#FBF7F0] shadow-[0_18px_40px_-10px_rgba(232,111,90,0.55)] transition-colors hover:bg-[#F4C95D] hover:text-[#162F33]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Prenons rendez-vous dès maintenant !</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>

                <span className="text-xs text-[#FBF7F0]/60">
                  Échange découverte offert · 30 min en visio
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
