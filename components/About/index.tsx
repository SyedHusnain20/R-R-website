"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const leftContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const leftItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
};

const tileItem = (delay = 0) => ({
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.68, delay, ease: EASE },
  },
});

/**
 * About section restored from the previous design ("Guided by Technical Mastery")
 * with rich staggered Framer Motion entrances and smooth GSAP ScrollTrigger counters,
 * harmonized with the obsidian (#070b0c / #131c1d / #223031) palette.
 */
export default function About() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [deployments, setDeployments] = useState(0);
  const [retention, setRetention] = useState(0);
  const hasCounted = useRef(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) {
      setDeployments(15);
      setRetention(98);
      return;
    }

    let raf = 0;

    const startCounting = () => {
      if (hasCounted.current) return;
      hasCounted.current = true;
      const duration = 2000;
      const start = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        // Smooth ease-out cubic so numbers accelerate then settle cleanly
        const eased = 1 - Math.pow(1 - t, 3);
        setDeployments(Math.round(eased * 15));
        setRetention(Math.round(eased * 98));
        if (t < 1) {
          raf = requestAnimationFrame(tick);
        }
      };

      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCounting();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="about"
      className="rr-section bg-[#070b0c] relative overflow-hidden"
    >
      {/* Anchor alias for any links pointing to #team */}
      <span id="team" aria-hidden="true" className="absolute -top-24 left-0" />

      {/* Top divider and subtle circuit trace from previous design */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-56 line-fade opacity-70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-72 h-72 circuit-bg opacity-15 pointer-events-none"
      />

      <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative z-10">
        {/* Left Column: Founders Info */}
        <motion.div
          variants={leftContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="lg:w-1/2 flex flex-col items-start w-full"
        >
          <motion.h6
            variants={leftItem}
            className="font-mono-custom text-xs text-primary uppercase mb-3 tracking-widest font-semibold"
          >
            The Architects
          </motion.h6>

          <motion.h2
            variants={leftItem}
            className="font-headline font-semibold text-[clamp(32px,4vw,58px)] leading-[1.06] tracking-[-0.035em] text-[#e9efee] mb-6"
          >
            Guided by <span className="text-[#69d8d0]">Technical</span>{" "}
            <span className="text-[#fbba6b]">Mastery</span>
          </motion.h2>

          <motion.p
            variants={leftItem}
            className="text-[#a5b3b1] font-body text-base sm:text-lg mb-10 leading-relaxed max-w-[34em]"
          >
            Founded by engineers with a combined 10+ years in systems architecture and digital product strategy. No account managers in between — the two people on your first call build and run your project from Hyderabad, Pakistan.
          </motion.p>

          {/* Founders Grid */}
          <motion.div
            variants={leftItem}
            className="grid grid-cols-2 gap-5 sm:gap-8 md:gap-12 w-full"
          >
            <div className="text-center sm:text-left group transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5">
              <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto sm:mx-0 mb-4 sm:mb-5 rounded-full border-2 border-[#fbba6b] p-1 overflow-hidden bg-[#0d1415] shadow-lg shadow-black/30 transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(251,186,107,0.28)]">
                <a
                  href="/Sheroz_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sheroz Khan CV"
                >
                  <Image
                    fill
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 112px, 128px"
                    className="object-cover rounded-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
                    alt="Sheroz Khan — Founder of R&R Digital Solutions, Chief Strategy/Finance Officer"
                    src="/sheroz.png"
                  />
                </a>
              </div>
              <h4 className="font-headline text-sm sm:text-base md:text-lg uppercase font-bold text-[#e9efee]">
                Founder
              </h4>
              <p className="font-mono-custom text-[11px] sm:text-xs text-[#fbba6b] tracking-wider font-medium mt-0.5">
                Sheroz Khan
              </p>
              <p className="text-xs text-[#a5b3b1] mt-1 leading-snug">
                Industrial engineer · Dawlance &amp; Haleon
              </p>
            </div>

            <div className="text-center sm:text-left group transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5">
              <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto sm:mx-0 mb-4 sm:mb-5 rounded-full border-2 border-[#69d8d0] p-1 overflow-hidden bg-[#0d1415] shadow-lg shadow-black/30 transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(105,216,208,0.28)]">
                <a
                  href="https://hasnainzainulabdinporfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hasnain Zainulabdin Portfolio"
                >
                  <Image
                    fill
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 112px, 128px"
                    className="object-cover object-top rounded-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
                    alt="Hasnain Zainulabdin — Co-Founder of R&R Digital Solutions, Chief Technology/Production Officer"
                    src="/hasnain-portrait.png"
                  />
                </a>
              </div>
              <h4 className="font-headline text-sm sm:text-base md:text-lg uppercase font-bold text-[#e9efee]">
                Co-Founder
              </h4>
              <p className="font-mono-custom text-[11px] sm:text-xs text-[#69d8d0] tracking-wider font-medium mt-0.5">
                Hasnain Zainulabdin
              </p>
              <p className="text-xs text-[#a5b3b1] mt-1 leading-snug">
                Software engineer · Led ShariahEase
              </p>
            </div>
          </motion.div>

          <motion.div variants={leftItem}>
            <Link
              href="/about"
              className="group rr-link inline-flex items-center gap-2 mt-9 sm:mt-11 font-mono-custom text-xs uppercase tracking-widest font-semibold min-h-[40px]"
            >
              Meet the Full Team
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Column: Staggered 2×2 Visual Grid & GSAP Animated Counters */}
        <div
          ref={triggerRef}
          className="lg:w-1/2 grid grid-cols-2 gap-3.5 sm:gap-4 w-full"
        >
          <div className="space-y-3.5 sm:space-y-4 pt-6 sm:pt-12">
            <motion.div
              variants={tileItem(0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="h-40 sm:h-52 md:h-64 rounded-[8px] bg-[#131c1d] border border-[#223031] hover:border-[#69d8d0]/40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 relative overflow-hidden shadow-xl shadow-black/30 group"
            >
              <Image
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover opacity-65 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                alt="Microprocessor circuit board closeup representing R&R Digital Solutions hardware and embedded systems expertise"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxPpR5m9BirrajBlmQlW6bEGZLo-Yn0mCEHxCmC5ZrLBfwocANry5EjZt-_QyV9DAT_QnMFGi2nsxizwgXfz4t11iryDhEJ3yec10bhkKH00-LbcrQe2YGDfB6n5k6TfDthHyvL4oq1M1drnZA1cnWvB3d5wUFxxN-n4FShIPv1UUPjx1NlmIfgOO0i8q4qiAlmhLYI6Aky0y_nNe8wPibY7TtI4wgYSeYEPgn-k2g7p9at2ZcCZs68z8JJFDgoPT83yksWOx_0ohk"
              />
            </motion.div>

            <motion.div
              variants={tileItem(0.16)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="h-32 sm:h-40 md:h-48 rounded-[8px] bg-[#131c1d] border border-[#223031] hover:border-[#69d8d0]/55 hover:shadow-[0_0_24px_rgba(105,216,208,0.14)] transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 relative overflow-hidden shadow-xl shadow-black/30 flex flex-col justify-end p-4 sm:p-5 md:p-6 group"
            >
              <span className="font-headline text-3xl sm:text-5xl md:text-6xl text-[#69d8d0]/30 group-hover:text-[#69d8d0]/50 transition-colors duration-300 absolute top-3 sm:top-4 right-4 sm:right-5 font-bold tabular-nums">
                <span>{deployments}</span>+
              </span>
              <p className="font-mono-custom text-[10px] sm:text-xs uppercase tracking-wider text-[#e9efee] font-semibold relative z-10 leading-snug">
                Successful Deployments Globally
              </p>
            </motion.div>
          </div>

          <div className="space-y-3.5 sm:space-y-4">
            <motion.div
              variants={tileItem(0.11)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="h-32 sm:h-40 md:h-48 rounded-[8px] bg-[#131c1d] border border-[#223031] hover:border-[#fbba6b]/55 hover:shadow-[0_0_24px_rgba(251,186,107,0.14)] transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 relative overflow-hidden shadow-xl shadow-black/30 flex flex-col justify-end p-4 sm:p-5 md:p-6 group"
            >
              <span className="font-headline text-3xl sm:text-5xl md:text-6xl text-[#fbba6b]/30 group-hover:text-[#fbba6b]/50 transition-colors duration-300 absolute top-3 sm:top-4 right-4 sm:right-5 font-bold tabular-nums">
                <span>{retention}</span>%
              </span>
              <p className="font-mono-custom text-[10px] sm:text-xs uppercase tracking-wider text-[#e9efee] font-semibold relative z-10 leading-snug">
                Client Retention Rate
              </p>
            </motion.div>

            <motion.div
              variants={tileItem(0.22)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="h-40 sm:h-52 md:h-64 rounded-[8px] bg-[#131c1d] border border-[#223031] hover:border-[#fbba6b]/40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 relative overflow-hidden shadow-xl shadow-black/30 group"
            >
              <Image
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover opacity-65 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                alt="Software architect workspace with multiple monitors displaying code and dashboards at R&R Digital Solutions"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAL26Vjzu5gYb4XJxgriEiXUAgPimcF0t8Qtqgr1bhl2SZ_XIu0_oNtTKmcTovBus5nnTFwS-rJ8JrOFueGRJi7_rd5fugK7F5G8OGQuYE59qhYDHaV_j0clE4HrqdAh65luTmaknmSLXPclgkqeGVMNArOMRjUQRoLx33jgw7f2Nv3qDYZSNq_jMi3JtZKymCG91GJ64fnMJYwbvqCwy-Wmn7ltGV5vY5-JNEdCrHlCK08z7a3VzZVbTaiExXwkhTAoOg3ox0YEgbB"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
