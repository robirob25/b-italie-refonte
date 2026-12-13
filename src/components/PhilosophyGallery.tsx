"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { GALLERY_MOMENTS, DOLCE_PILLARS } from "@/data/content";

export default function PhilosophyGallery() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Manifesto Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F5A]">
              Notre ambition
            </p>
            <h2 className="font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#162F33] sm:text-5xl lg:text-[3.4rem]">
              Une Italie qui ne se coche pas sur une liste, mais qui se vit à travers une{" "}
              <span className="italic text-[#E86F5A]">atmosphère</span>, une{" "}
              <span className="italic text-[#2D6E7E]">rencontre</span> et une{" "}
              <span className="italic text-[#E86F5A]">émotion</span>.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-[#162F33]/75 sm:text-lg">
              Pensés dans les <strong className="font-semibold text-[#162F33]">moindres détails</strong>,
              nos séjours sur mesure séduisent les voyageurs en quête d&apos;expériences rares et élégantes
              au cœur d&apos;une Italie plus intime, plus authentique et plus inspirante.
            </p>
            <p className="mt-4 font-serif text-xl italic text-[#162F33]">
              « Parce qu&apos;il existe mille façons de vivre la Dolce Vita… à vous de choisir la vôtre ! »
            </p>
          </motion.div>
        </div>

        {/* Interactive Expanding Italian Moments Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex flex-col gap-3 lg:h-[440px] lg:flex-row"
        >
          {GALLERY_MOMENTS.map((moment, idx) => {
            const isActive = activeIdx === idx;
            return (
              <motion.a
                key={moment.title}
                href={moment.href}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                layout
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-[28px] border border-[#162F33]/10 bg-[#162F33] ${
                  isActive
                    ? "h-72 lg:h-full lg:flex-[3.2]"
                    : "h-24 lg:h-full lg:flex-[1]"
                } transition-[flex-grow,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
              >
                <img
                  src={moment.image}
                  alt={moment.title}
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    isActive ? "scale-105" : "scale-100 opacity-80 group-hover:opacity-100"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-[#162F33]/85 via-[#162F33]/20 to-transparent"
                      : "bg-[#162F33]/40 group-hover:bg-[#162F33]/25"
                  }`}
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#FBF7F0]">
                  <div className="min-w-0">
                    <div
                      className={`flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4C95D] transition-all duration-300 ${
                        isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 lg:hidden"
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{moment.location}</span>
                    </div>
                    <h3
                      className={`mt-1 font-serif font-medium text-[#FBF7F0] transition-all duration-300 ${
                        isActive ? "text-2xl sm:text-3xl" : "text-xl lg:text-lg"
                      }`}
                    >
                      {moment.title}
                    </h3>
                  </div>

                  {isActive && (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FBF7F0]/18 text-[#FBF7F0] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#E86F5A]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* 3 Kinetic Dolce Vita Pillars */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {DOLCE_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.italian}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[28px] border border-[#162F33]/10 bg-white/75 p-8 shadow-[0_14px_40px_-20px_rgba(22,47,51,0.16)] backdrop-blur-sm transition-shadow hover:shadow-[0_24px_50px_-18px_rgba(22,47,51,0.22)]"
            >
              <div
                className="absolute top-0 left-0 h-1 w-full origin-left scale-x-35 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: pillar.accent }}
              />
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold tracking-[0.2em] text-[#162F33]/40">
                  {pillar.number}
                </span>
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    color: pillar.accent === "#F4C95D" ? "#9A7411" : pillar.accent,
                  }}
                >
                  {pillar.french}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-3xl font-medium italic text-[#162F33] sm:text-4xl">
                {pillar.italian}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#162F33]/72">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
