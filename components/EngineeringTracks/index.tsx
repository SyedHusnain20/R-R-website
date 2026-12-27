"use client";

import { ArrowRight, BarChart3, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES, type CategoryKey } from "@/lib/categories";

interface Track {
  key: CategoryKey;
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  icon: typeof BarChart3;
  accent: "secondary" | "primary";
  ctaLabel: string;
}

const tracks: Track[] = [
  {
    key: "business",
    id: "automation",
    code: "TRACK 01",
    title: CATEGORIES.business.name,
    subtitle: "Remove repetitive steps and put operational data to work",
    description:
      "We link the Microsoft tools your team already relies on — Power BI, Excel, Forms, Outlook and Power Automate — into dependable workflows, live reporting and exception alerts that keep daily operations moving without constant manual follow-up.",
    capabilities: [
      "Power BI",
      "Power Automate",
      "Microsoft Forms",
      "Excel Workflows",
      "Outlook Alerts",
      "QR Audits",
      "Expiry Tracking",
      "Operational Reporting",
    ],
    icon: BarChart3,
    accent: "secondary",
    ctaLabel: "Explore automation projects",
  },
  {
    key: "ai-software",
    id: "ai-software",
    code: "TRACK 02",
    title: CATEGORIES["ai-software"].name,
    subtitle: "Design and ship custom AI products around your own data",
    description:
      "From retrieval-grounded assistants for specialized domains to full web platforms, we build, evaluate and deploy software with clear guardrails, traceable answers and integrations into the channels your users already use.",
    capabilities: [
      "RAG Assistants",
      "FastAPI",
      "FAISS Retrieval",
      "Llama 3.3",
      "WhatsApp Assistants",
      "Web Platforms",
      "Domain-Specific AI",
    ],
    icon: BrainCircuit,
    accent: "primary",
    ctaLabel: "Explore AI & software projects",
  },
];

const accentClasses = {
  secondary: {
    topLine: "from-secondary/80 via-secondary/25 to-transparent",
    code: "text-secondary border-secondary/30 bg-secondary/5",
    icon: "text-secondary border-secondary/50 bg-secondary/5",
    hover: "hover:border-secondary/60 glow-secondary",
    cta: "text-secondary hover:text-on-surface",
    chip: "border-secondary/20 bg-secondary/5 text-secondary",
  },
  primary: {
    topLine: "from-primary/80 via-primary/25 to-transparent",
    code: "text-primary border-primary/30 bg-primary/5",
    icon: "text-primary border-primary/50 bg-primary/5",
    hover: "hover:border-primary/60 glow-teal",
    cta: "text-primary hover:text-on-surface",
    chip: "border-primary/20 bg-primary/5 text-primary",
  },
};

/** Two equal niche cards. Selecting a track filters the technical case studies below. */
export default function EngineeringTracks({
  onSelectTrack,
}: {
  onSelectTrack: (key: CategoryKey) => void;
}) {
  return (
    <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-[64px] relative overflow-hidden">
      <div className="absolute top-12 left-0 w-56 h-56 circuit-bg opacity-10 pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6 relative z-10">
        <div>
          <h6 className="font-mono-custom text-xs text-secondary uppercase mb-2 tracking-widest font-semibold">
            Two Dedicated Practices
          </h6>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl uppercase font-bold tracking-tight border-l-4 border-primary pl-6">
            Choose Your Engineering Track
          </h2>
        </div>
        <p className="text-on-surface-variant font-body text-sm sm:text-base max-w-md leading-relaxed">
          Focused teams built around the way your organization works — modernizing everyday
          operations on one side, creating new AI-driven products on the other.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-6 lg:gap-8 relative z-10">
        {tracks.map((track) => {
          const Icon = track.icon;
          const styles = accentClasses[track.accent];

          return (
            <motion.article
              key={track.key}
              id={track.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`scroll-mt-28 glass-card relative overflow-hidden p-8 rounded-sm border border-outline-variant/40 flex flex-col justify-between gap-8 transition-all ${styles.hover}`}
            >
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${styles.topLine}`}
              />

              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className={`w-12 h-12 shrink-0 rounded-sm border flex items-center justify-center ${styles.icon}`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`font-mono-custom text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-sm border font-semibold ${styles.code}`}
                  >
                    {track.code}
                  </span>
                </div>

                <div>
                  <h3 className="font-headline text-xl sm:text-2xl uppercase font-bold tracking-tight text-on-surface">
                    {track.title}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant mt-2">
                    {track.subtitle}
                  </p>
                </div>

                <p className="text-on-surface-variant font-body text-sm sm:text-base leading-relaxed">
                  {track.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {track.capabilities.map((capability) => (
                    <span
                      key={capability}
                      className={`font-mono-custom text-[10px] px-2.5 py-1 rounded-sm border ${styles.chip}`}
                    >
                      {capability}
                    </span>
                  ))}
                </div>
              </div>

              <footer className="pt-5 border-t border-outline-variant/30 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectTrack(track.key)}
                  className={`inline-flex items-center gap-2 font-mono-custom text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer ${styles.cta}`}
                >
                  {track.ctaLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <a
                  href="#contact"
                  className="font-mono-custom text-xs uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Discuss this track
                </a>
              </footer>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
