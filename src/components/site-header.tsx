"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "@/components/language-switcher";
import { useI18n } from "@/lib/i18n/LanguageProvider";

type NavChild = { label: string; href: string; hint: string };
type NavItem =
  | { id: string; label: string; href: string; children?: undefined }
  | { id: string; label: string; href: string; children: NavChild[] };

export default function SiteHeader() {
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpenMenu, setMobileOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const navItems: NavItem[] = [
    {
      id: "services",
      label: t.nav.services,
      href: "/#services",
      children: [
        {
          label: t.nav.servicesDeliver,
          href: "/#services",
          hint: t.nav.servicesDeliverHint,
        },
        {
          label: t.nav.servicesProcess,
          href: "/#process",
          hint: t.nav.servicesProcessHint,
        },
        {
          label: t.nav.servicesWhy,
          href: "/#about",
          hint: t.nav.servicesWhyHint,
        },
        {
          label: t.nav.servicesClients,
          href: "/#work",
          hint: t.nav.servicesClientsHint,
        },
        {
          label: t.nav.servicesAmbassador,
          href: "/#ambassadors",
          hint: t.nav.servicesAmbassadorHint,
        },
      ],
    },
    {
      id: "products",
      label: t.nav.products,
      href: "/demos",
      children: [
        {
          label: t.nav.productsDemos,
          href: "/demos",
          hint: t.nav.productsDemosHint,
        },
        {
          label: t.nav.productsWork,
          href: "/#work",
          hint: t.nav.productsWorkHint,
        },
      ],
    },
    {
      id: "bootcamp",
      label: t.nav.bootcamp,
      href: "/bootcamp",
      children: [
        {
          label: t.nav.bootcampFull,
          href: "/bootcamp",
          hint: t.nav.bootcampFullHint,
        },
        {
          label: t.nav.fieldAccel,
          href: "/field-acceleration",
          hint: t.nav.fieldAccelHint,
        },
      ],
    },
    { id: "about", label: t.nav.about, href: "/#about" },
    { id: "contact", label: t.nav.contact, href: "/#contact" },
  ];

  const openDropdown = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(id);
  };
  const scheduleCloseDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1.5px] bg-copper z-[60] origin-left"
        style={{ scaleX, boxShadow: "0 0 8px rgba(196,120,43,0.4), 0 0 2px rgba(196,120,43,0.6)" }}
      />

      <div className="fixed top-0 left-0 right-0 z-50 bg-[#061525] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-end h-8">
          <a
            href="https://portal.nurnex.com"
            className="flex items-center gap-1.5 text-[11px] tracking-wide text-white/50 hover:text-copper transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {t.nav.portal}
          </a>
        </div>
      </div>

      <header className="fixed top-8 left-0 right-0 z-50 bg-ink-navy/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-10 h-16 sm:h-20">
            <Link href="/" className="flex shrink-0 items-center group" aria-label="Nurnex Consulting home">
              <Image
                src="/nurnex-logo-white.svg"
                alt="Nurnex Consulting"
                width={946}
                height={130}
                priority
                unoptimized
                className="h-7 sm:h-8 w-auto -translate-y-[2px] opacity-95 group-hover:opacity-100 transition-opacity"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
              {navItems.map((item) =>
                item.children ? (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => openDropdown(item.id)}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-muted hover:text-white transition-colors text-sm tracking-wide"
                      aria-expanded={openMenu === item.id}
                      aria-haspopup="menu"
                      onFocus={() => openDropdown(item.id)}
                      onClick={() => setOpenMenu((v) => (v === item.id ? null : item.id))}
                    >
                      {item.label}
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={`transition-transform ${openMenu === item.id ? "rotate-180" : ""}`}
                        aria-hidden
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    <AnimatePresence>
                      {openMenu === item.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          role="menu"
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-[70]"
                          onMouseEnter={() => openDropdown(item.id)}
                          onMouseLeave={scheduleCloseDropdown}
                        >
                          <div
                            className={`${
                              item.children.length > 3 ? "w-[22rem]" : "w-80"
                            } rounded-xl border border-white/10 bg-ink-navy shadow-2xl shadow-black/50 overflow-hidden`}
                          >
                            {item.children.map((child) => (
                              <Link
                                key={`${item.id}-${child.href}-${child.label}`}
                                href={child.href}
                                role="menuitem"
                                onClick={() => setOpenMenu(null)}
                                className="block px-4 py-3.5 border-b border-white/5 last:border-b-0 hover:bg-copper/10 transition-colors"
                              >
                                <span className="block text-sm font-semibold text-white">{child.label}</span>
                                <span className="block text-xs text-muted mt-0.5">{child.hint}</span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="text-muted hover:text-white transition-colors text-sm tracking-wide"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <LanguageSwitcher />
              <Link
                href="/#contact"
                className="bg-copper hover:bg-copper/90 text-white px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all hover:shadow-lg hover:shadow-copper/20"
              >
                {t.nav.emailUs}
              </Link>
            </nav>

            <div className="lg:hidden flex items-center gap-2">
              <LanguageSwitcher compact />
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="text-white p-2"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
                </svg>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-ink-navy border-t border-white/5 overflow-hidden"
            >
              <nav className="flex flex-col px-4 py-4 gap-1">
                {navItems.map((item) =>
                  item.children ? (
                    <div key={item.id} className="py-1">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileOpenMenu((v) => (v === item.id ? null : item.id))
                        }
                        className="w-full flex items-center justify-between text-muted hover:text-white transition-colors py-2 text-sm tracking-wide"
                        aria-expanded={mobileOpenMenu === item.id}
                      >
                        {item.label}
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`transition-transform ${mobileOpenMenu === item.id ? "rotate-180" : ""}`}
                          aria-hidden
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                      <AnimatePresence>
                        {mobileOpenMenu === item.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pl-3 border-l border-copper/30 ml-1 mb-2"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={`${item.id}-m-${child.href}-${child.label}`}
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className="block py-2.5"
                              >
                                <span className="block text-sm text-white font-medium">{child.label}</span>
                                <span className="block text-xs text-muted">{child.hint}</span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-muted hover:text-white transition-colors py-2 text-sm tracking-wide"
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <a
                  href="https://portal.nurnex.com"
                  className="text-muted hover:text-copper transition-colors py-2 text-sm tracking-wide flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  {t.nav.portal}
                </a>
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="bg-copper text-white px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide text-center mt-2"
                >
                  {t.nav.emailUs}
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
