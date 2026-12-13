"use client";

import { motion } from "framer-motion";
import { Compass, ShieldCheck, Smartphone, Headphones, Star } from "lucide-react";
import { COMMITMENTS, CLIENT_REVIEWS } from "@/data/content";

const ICON_MAP = {
  compass: Compass,
  shield: ShieldCheck,
  smartphone: Smartphone,
  headset: Headphones,
};

export default function CommitmentsAndReviews() {
  return (
    <>
      {/* NOS ENGAGEMENTS — TACTILE BENTO */}
      <section id="engagements" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F5A]">
              Nos engagements
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#162F33] sm:text-5xl">
              Nous nous occupons de tout pour que vous voyagiez{" "}
              <span className="italic text-[#E86F5A]">l&apos;esprit tranquille</span>.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
              const isFeatured = Boolean(item.featured);
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-shadow ${
                    isFeatured
                      ? "bg-[#162F33] text-[#FBF7F0] shadow-[0_24px_55px_-18px_rgba(22,47,51,0.45)]"
                      : "border border-[#162F33]/10 bg-white/80 text-[#162F33] shadow-[0_14px_38px_-20px_rgba(22,47,51,0.16)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                          isFeatured
                            ? "bg-[#E86F5A] text-[#FBF7F0]"
                            : "bg-[#F2E9DC] text-[#162F33]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      {isFeatured && (
                        <img
                          src="./images/macaron-blanc.png"
                          alt="Membre du Collectif MyWay"
                          className="h-14 w-14 object-contain opacity-95"
                        />
                      )}
                    </div>

                    <h3
                      className={`mt-6 font-serif text-2xl font-medium ${
                        isFeatured ? "text-[#FBF7F0]" : "text-[#162F33]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isFeatured ? "text-[#FBF7F0]/78" : "text-[#162F33]/70"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {isFeatured && (
                    <p className="mt-6 border-t border-white/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4C95D]">
                      Immatriculation IM059190009
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RETOURS CLIENTS — 5/5 WALL OF LOVE */}
      <section
        id="avis"
        className="relative border-t border-[#162F33]/8 bg-[#F2E9DC]/55 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E86F5A]">
                Clients satisfaits
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#162F33] sm:text-5xl">
                Voici quelques-uns des{" "}
                <span className="italic text-[#E86F5A]">retours de nos voyageurs</span>.
              </h2>
            </div>

            {/* 5/5 Rating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 rounded-3xl border border-[#162F33]/10 bg-[#FBF7F0] px-6 py-4 shadow-sm"
            >
              <div className="font-serif text-5xl font-semibold text-[#162F33]">5.0</div>
              <div>
                <div className="flex items-center gap-0.5 text-[#E86F5A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#162F33]/65">
                  Noté 5 sur 5
                </p>
              </div>
            </motion.div>
          </div>

          {/* 6 Real Testimonials Grid — Clean Editorial Signatures */}
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_REVIEWS.map((review, idx) => (
              <motion.figure
                key={review.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col justify-between rounded-[28px] border border-[#162F33]/10 bg-[#FBF7F0] p-7 shadow-[0_14px_38px_-22px_rgba(22,47,51,0.18)] transition-all hover:border-[#E86F5A]/30 hover:bg-white"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#E86F5A]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>

                  <blockquote className="mt-5 font-serif text-[1.38rem] leading-snug text-[#162F33]">
                    « {review.quote} »
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-baseline justify-between border-t border-[#162F33]/8 pt-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#162F33]">
                    {review.name}
                  </p>
                  <p className="text-xs italic text-[#162F33]/60">{review.trip}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
