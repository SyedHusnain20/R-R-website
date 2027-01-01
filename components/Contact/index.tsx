"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import ContactForm from "./ContactForm";
import LocalTimes from "./LocalTimes";
import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_URL } from "./links";

const OptionGlobe = dynamic(() => import("@/components/Hero/OptionGlobe"), { ssr: false });

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const nearby = useInView(sectionRef, { once: true, margin: "600px 0px" });

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="rr-section rr-contact-bg border-t border-[#223031]/70 relative overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-[clamp(36px,6vw,110px)] items-start max-lg:pb-[min(62vw,420px)]! lg:min-h-[820px]"
    >
      {nearby && <OptionGlobe variant="contact" />}

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.72, ease: EASE }}
        className="relative"
      >
        <h2 className="rr-h2 text-[#e9efee] lg:text-[clamp(38px,5.3vw,84px)]">
          What should we automate first?
        </h2>
        <p className="mt-6 text-[#c6d1cf] text-[17px] leading-[1.65] max-w-[30em]">
          Three short questions. You can also{" "}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rr-link font-medium">
            message us on WhatsApp
          </a>{" "}
          or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="rr-link font-medium">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <LocalTimes />
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-[15px]">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="rr-link">
              {label}
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
        className="relative"
      >
        <ContactForm />
      </motion.div>
    </section>
  );
}
