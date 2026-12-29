"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const OptionGlobe = dynamic(() => import("./OptionGlobe"), { ssr: false });

export default function Hero() {
  const [webglOk, setWebglOk] = useState(true);

  return (
    <section
      className="relative min-h-[calc(100svh-72px)] md:h-[calc(100svh-72px)] md:min-h-[520px] md:max-h-[960px] flex flex-col justify-between gap-6 overflow-hidden rr-gutter pt-[clamp(24px,5.5vh,76px)] pb-[clamp(24px,4.5vh,52px)] max-md:justify-start max-md:gap-5 max-md:min-h-0 max-md:pb-[min(92vw,500px)]"
      aria-label="Hero"
    >
      {webglOk && (
        <OptionGlobe onWebGLUnavailable={() => setWebglOk(false)} />
      )}

      <h1
        className="relative z-10 font-hero font-bold text-[clamp(34px,min(6vw,10.5vh),106px)] leading-[1.03] tracking-[-0.045em] text-[#e9efee] pointer-events-none select-none max-md:text-[clamp(34px,9.5vw,70px)]"
        style={{ textShadow: "0 0 34px rgba(7,11,12,0.75)" }}
      >
        <span className="block">
          <span className="rr-word">
            <span style={{ animationDelay: "120ms" }}>We</span>
          </span>{" "}
          <span className="rr-word">
            <span style={{ animationDelay: "230ms" }}>automate</span>
          </span>
        </span>
        <span className="block">
          <span className="rr-word">
            <span style={{ animationDelay: "340ms" }}>the</span>
          </span>{" "}
          <span className="rr-word">
            <span style={{ animationDelay: "450ms" }}>busywork.</span>
          </span>
        </span>
      </h1>

      <div className="relative z-10 pointer-events-none">
        <p className="max-w-[29em] text-[clamp(16px,min(1.3vw,2.6vh),20px)] leading-[1.52] text-[#c6d1cf]">
          R&amp;R is an AI and software agency. We build assistants, automations and custom apps that handle your team&apos;s repetitive work.
        </p>
        <div className="flex flex-wrap gap-3 mt-5 pointer-events-auto">
          <a href="#contact" className="rr-btn">
            Start a project
          </a>
          <a href="#work" className="rr-btn rr-btn-o">
            See the work
          </a>
        </div>
      </div>
    </section>
  );
}
