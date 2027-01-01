"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const OptionGlobe = dynamic(() => import("./OptionGlobe"), { ssr: false });

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [webglOk, setWebglOk] = useState(true);

  return (
    <section
      className="relative min-h-[calc(100svh-72px)] md:h-[calc(100svh-72px)] md:min-h-[520px] md:max-h-[920px] flex flex-col justify-center overflow-hidden rr-gutter py-[clamp(32px,6vh,72px)] max-md:justify-start max-md:pt-10 max-md:min-h-0 max-md:pb-[min(132vw,760px)]"
      aria-label="Hero"
    >
      {webglOk && (
        <OptionGlobe onWebGLUnavailable={() => setWebglOk(false)} />
      )}

      <div className="relative z-10 flex flex-col items-start gap-9 sm:gap-12 md:gap-14 max-w-[920px]">
        <h1
          className="font-hero font-bold text-[clamp(34px,min(5.9vw,10.2vh),102px)] leading-[1.03] tracking-[-0.045em] text-[#e9efee] pointer-events-none select-none max-md:text-[clamp(34px,9.5vw,68px)]"
          style={{ textShadow: "0 0 34px rgba(7,11,12,0.78)" }}
        >
          <span className="block">
            <span className="rr-word">
              <span style={{ animationDelay: "100ms" }}>We</span>
            </span>{" "}
            <span className="rr-word">
              <span className="text-[#69d8d0]" style={{ animationDelay: "210ms" }}>
                automate
              </span>
            </span>
          </span>
          <span className="block">
            <span className="rr-word">
              <span style={{ animationDelay: "320ms" }}>the</span>
            </span>{" "}
            <span className="rr-word">
              <span className="text-[var(--am)]" style={{ animationDelay: "430ms" }}>
                busywork.
              </span>
            </span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.45, ease: EASE }}
          className="pointer-events-none"
        >
          <p className="max-w-[30em] text-[clamp(16px,min(1.32vw,2.6vh),20px)] leading-[1.55] text-[#c6d1cf]">
            R&amp;R is an AI and software agency. We build assistants, automations and custom apps that handle your team&apos;s repetitive work.
          </p>
          <div className="flex flex-wrap gap-3.5 mt-7 pointer-events-auto">
            <a href="#contact" className="rr-btn">
              Start a project
            </a>
            <a href="#work" className="rr-btn rr-btn-o">
              See the work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
