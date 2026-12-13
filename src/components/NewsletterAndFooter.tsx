"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import { LINKS, VOYAGE_SUBMENU, BLOG_DESTINATIONS } from "@/data/content";

export default function NewsletterAndFooter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Veuillez saisir une adresse email valide.");
      return;
    }
    if (!consent) {
      setError("Merci de cocher la case pour rejoindre Andiamo.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <>
      {/* NEWSLETTER ANDIAMO! — POSTCARD STYLE */}
      <section id="newsletter" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[36px] border border-[#162F33]/12 bg-white shadow-[0_30px_80px_-28px_rgba(22,47,51,0.22)]"
          >
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:p-14">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src="./images/logo-corail.png"
                    alt="B. Italie Le Blog"
                    className="h-8 w-auto"
                  />
                  <span className="rounded-full bg-[#E86F5A]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E86F5A]">
                    Voyages • Art de vivre • Adresses confidentielles
                  </span>
                </div>

                <h2 className="mt-6 font-serif text-4xl leading-[1.06] font-medium tracking-tight text-[#162F33] sm:text-5xl">
                  Recevoir <span className="italic text-[#E86F5A]">ANDIAMO !</span>
                </h2>
                <p className="mt-2 font-serif text-xl italic text-[#162F33]/75">
                  Le rendez-vous des amoureux de l&apos;Italie — chaque samedi dans votre boîte mail.
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#162F33]/75 sm:text-base">
                  Chaque samedi, l&apos;Italie s&apos;invite chez vous : une immersion dans l&apos;Italie
                  que seuls les initiés connaissent. Des récits inspirants, des adresses confidentielles
                  choisies avec soin et des idées d&apos;escapades pour imaginer et organiser votre prochain voyage.
                </p>

                {/* Launch Offer */}
                <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-[#E86F5A]/25 bg-[#FBF7F0] px-5 py-3 text-sm font-medium text-[#162F33]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#E86F5A]" />
                  <span>
                    <strong>Offre de lancement :</strong> bénéficiez de{" "}
                    <strong className="text-[#E86F5A]">10% de remise</strong> sur tout devis signé.
                  </span>
                </div>
              </div>

              {/* Right Interactive Form */}
              <div className="lg:col-span-5">
                <div className="rounded-[28px] border border-[#162F33]/10 bg-[#FBF7F0] p-6 sm:p-7">
                  <AnimatePresence mode="wait">
                    {!submitted ? (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        onSubmit={handleSubmit}
                        className="space-y-4"
                      >
                        <div>
                          <label
                            htmlFor="andiamo-email"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#162F33]/70"
                          >
                            Votre adresse email
                          </label>
                          <div className="relative mt-2">
                            <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#162F33]/40" />
                            <input
                              id="andiamo-email"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="votre@email.fr"
                              className="w-full rounded-full border border-[#162F33]/15 bg-white py-3.5 pr-4 pl-11 text-sm text-[#162F33] placeholder:text-[#162F33]/40 focus:border-[#E86F5A] focus:outline-none focus:ring-2 focus:ring-[#E86F5A]/20"
                            />
                          </div>
                        </div>

                        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#162F33]/70">
                          <input
                            type="checkbox"
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            className="mt-0.5 h-4 w-4 rounded border-[#162F33]/30 accent-[#E86F5A]"
                          />
                          <span>
                            Cocher cette case pour rejoindre &quot;Andiamo&quot;. Votre adresse email
                            ne sera jamais vendue ni cédée à des tiers. Désabonnement à tout moment.
                          </span>
                        </label>

                        {error && (
                          <p className="text-xs font-medium text-[#E86F5A]">{error}</p>
                        )}

                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E86F5A] px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#FBF7F0] shadow-[0_12px_28px_-8px_rgba(232,111,90,0.55)] transition-colors hover:bg-[#162F33]"
                        >
                          <span>Je m&apos;inscris !</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </motion.button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-6 text-center"
                      >
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#162F33] text-[#F4C95D]">
                          <CheckCircle2 className="h-7 w-7" />
                        </div>
                        <h3 className="mt-4 font-serif text-2xl font-medium text-[#162F33]">
                          Merci d&apos;avoir rejoint &quot;Andiamo&quot; !
                        </h3>
                        <p className="mt-2 text-sm text-[#162F33]/70">
                          Rendez-vous samedi prochain pour une nouvelle édition pleine d&apos;adresses
                          confidentielles et d&apos;inspirations italiennes.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MEDITERRANEAN FOOTER */}
      <footer className="border-t border-white/10 bg-[#162F33] pt-20 pb-12 text-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <div className="inline-flex rounded-2xl bg-[#FBF7F0] px-4 py-2.5">
                <img
                  src="./images/logo-vert.png"
                  alt="B. Italie Travel"
                  className="h-8 w-auto"
                />
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FBF7F0]/72">
                La Dolce Vita... au rythme de vos envies ! Voyages sur-mesure en Italie,
                expériences rares et adresses confidentielles imaginées par Sandrine Ferri.
              </p>

              {/* MyWay Seal */}
              <div className="mt-7 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <img
                  src="./images/macaron-blanc.png"
                  alt="Membre du Collectif MyWay"
                  className="h-14 w-14 shrink-0 object-contain"
                />
                <div className="text-xs leading-relaxed text-[#FBF7F0]/75">
                  <p className="font-semibold text-[#F4C95D]">
                    B. Italie Travel · Collectif MyWay
                  </p>
                  <p>Immatriculation IM059190009</p>
                </div>
              </div>
            </div>

            {/* Voyages Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4C95D]">
                Voyages Signature
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-[#FBF7F0]/75">
                {VOYAGE_SUBMENU.slice(0, 7).map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[#F28D7B]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Blog & Destinations */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4C95D]">
                Le Blog
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-[#FBF7F0]/75">
                {BLOG_DESTINATIONS.map((dest) => (
                  <li key={dest.label}>
                    <a
                      href={dest.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-[#F28D7B]"
                    >
                      {dest.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bureaux & Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4C95D]">
                Nos bureaux
              </h3>
              <div className="mt-5 flex items-start gap-3 text-sm text-[#FBF7F0]/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E86F5A]" />
                <div>
                  <p>365, Avenue des Genévriers</p>
                  <p>13 600 LA CIOTAT</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={LINKS.calendly}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E86F5A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FBF7F0] transition-colors hover:bg-[#F4C95D] hover:text-[#162F33]"
                >
                  Prendre rendez-vous
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={LINKS.contact}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FBF7F0]/85 transition-colors hover:border-[#F28D7B] hover:text-[#F28D7B]"
                >
                  Nous contacter
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#FBF7F0]/55 sm:flex-row">
            <p>© 2026 BEL PAESE · B. Italie Travel — Tous droits réservés.</p>
            <div className="flex items-center gap-5">
              <a
                href={LINKS.cgv}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#FBF7F0]"
              >
                CGVs
              </a>
              <span>·</span>
              <a
                href={LINKS.mentions}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#FBF7F0]"
              >
                Mentions légales
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
