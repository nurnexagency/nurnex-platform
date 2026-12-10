"use client";

import { useState, useEffect, useCallback, useId, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ConstellationBg from "@/components/bg/constellation-bg";
import { CATALOGUE_URL } from "@/lib/contact";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import type { ServiceCardId } from "@/lib/i18n/homepage";

type ServiceCategory = "microsoft" | "data" | "ai" | "digital";

interface ServiceMeta {
  id: ServiceCardId;
  category: ServiceCategory;
  icon: React.ReactNode;
}

interface ServiceData extends ServiceMeta {
  name: string;
  shortDesc: string;
  fullDesc: string;
  includes: string[];
  forWhom: string;
  timeline: string;
}

const SERVICE_META: ServiceMeta[] = [
  {
    id: "discovery",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M9 17H5a2 2 0 0 0-2 2m14-2h4a2 2 0 0 1 2 2M12 3v4m0 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
        <circle cx="12" cy="11" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "powerbi-exec",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 14l3-3 2 2 5-5" />
      </svg>
    ),
  },
  {
    id: "workflow",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M12 2v6m0 8v6M2 12h6m8 0h6" />
        <circle cx="12" cy="12" r="3" />
        <path d="M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M4.93 19.07l4.24-4.24m5.66-5.66l4.24-4.24" />
      </svg>
    ),
  },
  {
    id: "powerbi-rescue",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h4" />
      </svg>
    ),
  },
  {
    id: "coe",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "copilot",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.5 4.5-3 6l-4 5-4-5c-1.5-1.5-3-3.5-3-6a7 7 0 0 1 7-7Z" />
        <circle cx="12" cy="9" r="2" />
      </svg>
    ),
  },
  {
    id: "power-apps",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M7 20h10M3 10h18" />
        <circle cx="8" cy="10" r="1" fill="currentColor" />
        <circle cx="12" cy="10" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "training",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        <path d="M8 7h8M8 11h6" />
      </svg>
    ),
  },
  {
    id: "retainer",
    category: "microsoft",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    id: "azure-pipelines",
    category: "data",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M2 20h20M5 20V8l7-5 7 5v12" />
        <rect x="9" y="12" width="6" height="8" />
      </svg>
    ),
  },
  {
    id: "databricks",
    category: "data",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M12 2L2 7l10 5 10-5-10-5Z" />
        <path d="M2 12l10 5 10-5" />
        <path d="M2 17l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: "snowflake",
    category: "data",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M12 2v20M17 4.5l-5 3-5-3M7 19.5l5-3 5 3" />
        <path d="M2 12h20M4.5 7l3 5-3 5M19.5 7l-3 5 3 5" />
      </svg>
    ),
  },
  {
    id: "ingestion",
    category: "data",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M22 12h-6l-2 3h-4l-2-3H2" />
        <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z" />
      </svg>
    ),
  },
  {
    id: "ml",
    category: "ai",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-5 3 3 5-7" />
        <circle cx="19" cy="6" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "applied-ai",
    category: "ai",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8Z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z" />
        <path d="M5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6Z" />
      </svg>
    ),
  },
  {
    id: "legacy",
    category: "ai",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5" />
        <path d="M20 3.5v5h-5" />
        <path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5" />
        <path d="M4 20.5v-5h5" />
      </svg>
    ),
  },
  {
    id: "website",
    category: "digital",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    id: "mobile",
    category: "digital",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7" aria-hidden>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, rotateX: 12, scale: 0.92 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

function ServiceModal({
  service,
  onClose,
}: {
  service: ServiceData;
  onClose: () => void;
}) {
  const { t, home } = useI18n();
  const ui = home.servicesUi;
  const titleId = useId();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        aria-hidden
      />

      <motion.div
        className="relative bg-card-bg border border-white/10 rounded-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto modal-scroll"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.95 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-white transition-colors p-1"
          aria-label={ui.closeLabel}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M6 6l12 12M6 18L18 6" />
          </svg>
        </button>

        <div className="flex items-start gap-4 mb-6 pr-8">
          <div className="text-copper flex-shrink-0 mt-1">{service.icon}</div>
          <h2 id={titleId} className="text-white font-bold text-xl sm:text-2xl leading-tight">
            {service.name}
          </h2>
        </div>

        <div className="mb-6">
          {service.fullDesc.split("\n\n").map((para, i) => (
            <p key={i} className="text-muted text-sm sm:text-base leading-relaxed mb-3 last:mb-0">
              {para}
            </p>
          ))}
        </div>

        <div className="mb-6">
          <h3 className="text-white font-semibold text-base mb-3 flex items-center gap-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="#C4782B" strokeWidth="1.5" className="w-4 h-4" aria-hidden>
              <path d="M9 12l2 2 4-4" />
              <circle cx="12" cy="12" r="10" />
            </svg>
            {ui.includesLabel}
          </h3>
          <ul className="space-y-2">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                <span className="text-copper mt-0.5 flex-shrink-0" aria-hidden>
                  ✦
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-ink-navy/50 rounded-xl p-4">
            <p className="text-copper text-xs tracking-wide uppercase mb-1.5">{ui.forWhomLabel}</p>
            <p className="text-white text-sm">{service.forWhom}</p>
          </div>
          <div className="bg-ink-navy/50 rounded-xl p-4">
            <p className="text-copper text-xs tracking-wide uppercase mb-1.5">{ui.timelineLabel}</p>
            <p className="text-white text-sm">{service.timeline}</p>
          </div>
        </div>

        <a
          href="#contact"
          onClick={onClose}
          className="block w-full text-center bg-copper hover:bg-copper/90 text-white px-8 py-3.5 rounded-lg font-medium tracking-wide transition-all hover:shadow-lg hover:shadow-copper/20"
        >
          {t.contact.ctaPrimary}
        </a>
      </motion.div>
    </motion.div>
  );
}

function ServiceCard({
  service,
  index,
  learnMore,
  onOpen,
}: {
  service: ServiceData;
  index: number;
  learnMore: string;
  onOpen: () => void;
}) {
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    },
    [onOpen]
  );

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={cardVariants}
      role="button"
      tabIndex={0}
      aria-label={`${service.name}. ${learnMore}`}
      onClick={onOpen}
      onKeyDown={onKeyDown}
      className="group relative bg-card-bg border border-white/5 rounded-xl p-6 hover:border-copper/30 transition-all duration-300 hover:shadow-[0_4px_30px_rgba(196,120,43,0.1)] flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-ink-navy"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="text-copper mb-4 group-hover:scale-110 transition-transform duration-300">
        {service.icon}
      </div>
      <h3 className="text-white font-semibold text-base mb-2 leading-snug">{service.name}</h3>
      <p className="text-muted text-sm leading-relaxed mb-4 flex-1">{service.shortDesc}</p>
      <div className="flex items-center mt-auto pt-4 border-t border-white/5">
        <span className="text-copper text-sm font-medium group-hover:tracking-wider transition-all duration-300">
          {learnMore}
        </span>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const { t, home } = useI18n();
  const [selectedId, setSelectedId] = useState<ServiceCardId | null>(null);

  const services = useMemo<ServiceData[]>(
    () =>
      SERVICE_META.map((meta) => ({
        ...meta,
        ...home.serviceCards[meta.id],
      })),
    [home.serviceCards]
  );

  const microsoftServices = useMemo(
    () => services.filter((s) => s.category === "microsoft"),
    [services]
  );
  const dataServices = useMemo(() => services.filter((s) => s.category === "data"), [services]);
  const aiServices = useMemo(() => services.filter((s) => s.category === "ai"), [services]);
  const digitalServices = useMemo(
    () => services.filter((s) => s.category === "digital"),
    [services]
  );

  const selectedService = useMemo(
    () => (selectedId ? services.find((s) => s.id === selectedId) : undefined),
    [services, selectedId]
  );

  const learnMore = home.servicesUi.learnMore;

  return (
    <section id="services" className="relative py-20 sm:py-28 bg-ink-navy overflow-hidden">
      <ConstellationBg />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(255,255,255,0.5) 30px, rgba(255,255,255,0.5) 31px)",
          opacity: 0.03,
        }}
      />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(196,120,43,0.04)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-16"
        >
          <p className="text-copper text-sm tracking-[0.3em] uppercase mb-3">{t.services.eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">{t.services.title}</h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t.services.intro}
          </p>
          <a
            href={CATALOGUE_URL}
            download="Nurnex_Consulting_Catalogue.pdf"
            className="inline-flex items-center gap-2 mt-6 text-copper hover:text-white border border-copper/40 hover:border-copper hover:bg-copper/10 px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4" aria-hidden>
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" />
            </svg>
            {t.services.downloadCatalogue}
          </a>
        </motion.div>

        <div className="mb-14">
          <h3 className="text-white font-semibold text-lg mb-2 tracking-wide">{t.services.microsoft}</h3>
          <p className="text-muted text-sm mb-6 max-w-2xl">
            {t.services.microsoftHint}
          </p>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            style={{ perspective: "1200px" }}
          >
            {microsoftServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                learnMore={learnMore}
                onOpen={() => setSelectedId(service.id)}
              />
            ))}
          </div>
        </div>

        <div className="mb-14">
          <h3 className="text-white font-semibold text-lg mb-2 tracking-wide">{t.services.data}</h3>
          <p className="text-muted text-sm mb-6 max-w-2xl">
            {t.services.dataHint}
          </p>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            style={{ perspective: "1200px" }}
          >
            {dataServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                learnMore={learnMore}
                onOpen={() => setSelectedId(service.id)}
              />
            ))}
          </div>
        </div>

        <div className="mb-14">
          <h3 className="text-white font-semibold text-lg mb-2 tracking-wide">{t.services.ai}</h3>
          <p className="text-muted text-sm mb-6 max-w-2xl">
            {t.services.aiHint}
          </p>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            style={{ perspective: "1200px" }}
          >
            {aiServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                learnMore={learnMore}
                onOpen={() => setSelectedId(service.id)}
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold text-lg mb-2 tracking-wide">{t.services.digital}</h3>
          <p className="text-muted text-sm mb-6 max-w-2xl">
            {t.services.digitalHint}
          </p>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            style={{ perspective: "1200px" }}
          >
            {digitalServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                learnMore={learnMore}
                onOpen={() => setSelectedId(service.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <ServiceModal service={selectedService} onClose={() => setSelectedId(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
