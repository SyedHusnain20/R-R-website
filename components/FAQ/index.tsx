"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Faq } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * FAQ section restored from the previous design ("System Clarifications" centered
 * accordion with smooth Framer Motion height/opacity transition) and harmonized
 * with the obsidian (#0d1415 / #131c1d / #223031) palette.
 */
export default function FAQ({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (items.length === 0) return null;

  return (
    <section
      id="faq"
      className="rr-section bg-[#0d1415] border-t border-[#223031]/70 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-56 line-fade-gold opacity-60 pointer-events-none"
      />

      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-14"
        >
          <p className="font-mono-custom text-xs text-[#69d8d0] uppercase tracking-widest font-semibold mb-3">
            FAQ
          </p>
          <h2 className="font-headline font-semibold text-[clamp(32px,4.2vw,58px)] leading-[1.06] tracking-[-0.035em] text-[#e9efee]">
            System Clarifications
          </h2>
        </motion.div>

        <div className="space-y-4">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE }}
                className={`rounded-[8px] border bg-[#131c1d] overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "border-[#69d8d0]/45 shadow-lg shadow-black/25"
                    : "border-[#223031] hover:border-[#3a5957]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  className="flex justify-between items-center gap-4 w-full p-6 text-left cursor-pointer transition-colors hover:bg-[#192425]/60"
                >
                  <span className="font-headline text-[18px] sm:text-[20px] font-semibold text-[#e9efee] leading-[1.3]">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className={`shrink-0 transition-colors ${
                      isOpen ? "text-[#fbba6b]" : "text-[#69d8d0]"
                    }`}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <div className="px-6 pb-6 text-[#a5b3b1] font-body text-[15px] sm:text-[16px] leading-[1.65] border-t border-[#223031] pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
