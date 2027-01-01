"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Motion/Reveal";
import type { ProcessStep } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProcessClient({ steps }: { steps: ProcessStep[] }) {
  return (
    <section id="process" className="rr-section bg-[#070b0c] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-56 line-fade opacity-60 pointer-events-none"
      />

      <Reveal>
        <h2 className="rr-h2 text-[#e9efee]">How a project runs</h2>
      </Reveal>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-11 gap-x-6 mt-[clamp(44px,5vw,84px)]">
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          return (
            <motion.li
              key={step.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.62, delay: i * 0.12, ease: EASE }}
              className="relative pt-[34px] pr-7 group"
            >
              {/* Animated horizontal line */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: i * 0.12, ease: EASE }}
                style={{ transformOrigin: "left center" }}
                className="absolute left-0 right-0 top-0 h-px bg-[#3a5957]"
              />
              {/* Animated node dot */}
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: i * 0.12 + 0.1, ease: EASE }}
                className={`absolute left-0 top-[-5.5px] w-[11px] h-[11px] rounded-full transition-transform duration-300 group-hover:scale-125 ${
                  isLast ? "bg-[#e9efee]" : "bg-[#69d8d0]"
                }`}
              />
              <span className="block font-mono-custom text-xs text-[#69d8d0]/80 mb-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="rr-h3 text-[#e9efee] group-hover:text-[#69d8d0] transition-colors">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[#a5b3b1] leading-[1.6]">
                {step.description}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
