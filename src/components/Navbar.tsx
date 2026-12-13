"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { LINKS, VOYAGE_SUBMENU, BLOG_DESTINATIONS } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"voyages" | "blog" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? "border border-[#162F33]/10 bg-[#FBF7F0]/88 px-5 py-2.5 shadow-[0_12px_40px_-12px_rgba(22,47,51,0.14)] backdrop-blur-xl"
              : "border border-transparent bg-[#FBF7F0]/60 px-4 py-3 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="B. Italie Travel Accueil"
          >
            <img
              src="./images/logo-vert.png"
              alt="B. Italie Travel"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:h-10"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("voyages")}
            >
              <a
                href="#collections"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[#162F33]/85 transition-colors hover:bg-[#162F33]/5 hover:text-[#162F33]"
              >
                Voyages Signature
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    openMenu === "voyages" ? "rotate-180 text-[#E86F5A]" : ""
                  }`}
                />
              </a>

              <AnimatePresence>
                {openMenu === "voyages" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-3"
                  >
                    <div className="w-[340px] overflow-hidden rounded-3xl border border-[#162F33]/10 bg-[#FBF7F0]/98 p-2.5 shadow-[0_24px_60px_-15px_rgba(22,47,51,0.2)] backdrop-blur-2xl">
                      <div className="mb-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#162F33]/50">
                        Collections sur-mesure
                      </div>
                      <div className="grid gap-0.5">
                        {VOYAGE_SUBMENU.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium text-[#162F33] transition-colors hover:bg-[#162F33]/[0.05]"
                          >
                            <span className="transition-colors group-hover:text-[#E86F5A]">
                              {item.label}
                            </span>
                            <span className="rounded-full bg-[#162F33]/[0.06] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#162F33]/65 group-hover:bg-[#E86F5A]/15 group-hover:text-[#E86F5A]">
                              {item.tag}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#sandrine"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#162F33]/85 transition-colors hover:bg-[#162F33]/5 hover:text-[#162F33]"
            >
              À propos
            </a>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("blog")}
            >
              <a
                href={LINKS.blog}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[#162F33]/85 transition-colors hover:bg-[#162F33]/5 hover:text-[#162F33]"
              >
                Le Blog
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    openMenu === "blog" ? "rotate-180 text-[#E86F5A]" : ""
                  }`}
                />
              </a>

              <AnimatePresence>
                {openMenu === "blog" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-3"
                  >
                    <div className="w-60 overflow-hidden rounded-3xl border border-[#162F33]/10 bg-[#FBF7F0]/98 p-2.5 shadow-[0_24px_60px_-15px_rgba(22,47,51,0.2)] backdrop-blur-2xl">
                      <div className="mb-1 px-3 py-1.5">
                        <img
                          src="./images/logo-corail.png"
                          alt="B. Italie Le Blog"
                          className="h-5 w-auto"
                        />
                      </div>
                      {BLOG_DESTINATIONS.map((dest) => (
                        <a
                          key={dest.label}
                          href={dest.href}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between rounded-2xl px-3.5 py-2 text-sm font-medium text-[#162F33] transition-colors hover:bg-[#E86F5A]/10 hover:text-[#E86F5A]"
                        >
                          <span>{dest.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-40" />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#avis"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#162F33]/85 transition-colors hover:bg-[#162F33]/5 hover:text-[#162F33]"
            >
              Avis clients
            </a>

            <a
              href="#newsletter"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#162F33]/85 transition-colors hover:bg-[#162F33]/5 hover:text-[#162F33]"
            >
              Andiamo !
            </a>
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <a
              href={LINKS.calendly}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-[#162F33]/80 transition-colors hover:text-[#E86F5A] xl:inline-flex"
            >
              Prendre RDV
            </a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={LINKS.devis}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#E86F5A] px-5 py-2.5 text-sm font-semibold text-[#FBF7F0] shadow-[0_8px_24px_-6px_rgba(232,111,90,0.55)] transition-colors hover:bg-[#162F33]"
            >
              <span>Demander un devis</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </motion.a>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#162F33]/15 text-[#162F33] transition-colors hover:bg-[#162F33]/5 lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#162F33]/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#FBF7F0] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#162F33]/10 pb-5">
                  <img
                    src="./images/logo-vert.png"
                    alt="B. Italie Travel"
                    className="h-8 w-auto"
                  />
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#162F33]/5 text-[#162F33]"
                    aria-label="Fermer le menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-5">
                  <a
                    href="#collections"
                    onClick={() => setMobileOpen(false)}
                    className="font-serif text-3xl font-medium text-[#162F33] hover:text-[#E86F5A]"
                  >
                    Nos Voyages Signature
                  </a>
                  <a
                    href="#sandrine"
                    onClick={() => setMobileOpen(false)}
                    className="font-serif text-3xl font-medium text-[#162F33] hover:text-[#E86F5A]"
                  >
                    Piacere, Sono Sandrine
                  </a>
                  <a
                    href="#engagements"
                    onClick={() => setMobileOpen(false)}
                    className="font-serif text-3xl font-medium text-[#162F33] hover:text-[#E86F5A]"
                  >
                    Nos Engagements
                  </a>
                  <a
                    href="#avis"
                    onClick={() => setMobileOpen(false)}
                    className="font-serif text-3xl font-medium text-[#162F33] hover:text-[#E86F5A]"
                  >
                    Retours Clients
                  </a>
                  <a
                    href={LINKS.blog}
                    target="_blank"
                    rel="noreferrer"
                    className="font-serif text-3xl font-medium text-[#E86F5A]"
                  >
                    Lire le Blog ↗
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#162F33]/10 pt-6">
                <a
                  href={LINKS.calendly}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#162F33] px-6 py-3.5 text-sm font-semibold text-[#FBF7F0]"
                >
                  Prenons rendez-vous (30 min)
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={LINKS.devis}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#E86F5A] px-6 py-3.5 text-sm font-semibold text-[#FBF7F0]"
                >
                  Demander un devis sur-mesure
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
