"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 flex items-center justify-between gap-4 py-3 rr-gutter transition-all duration-300 ${
          scrolled
            ? "bg-[#070b0c]/94 backdrop-blur-md border-b border-[#223031]/90 shadow-lg shadow-black/25"
            : "bg-[#070b0c]/82 backdrop-blur-md border-b border-transparent"
        }`}
      >
        {/* Previous design logo & teal wordmark */}
        <Link
          href="/"
          aria-label="R&R Digital Solutions, home"
          className="flex items-center gap-2.5 sm:gap-3 min-h-[44px] no-underline shrink-0 group"
        >
          <Image
            alt="R&R Digital Solutions logo — teal and silver emblem"
            className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
            src="/logo.png"
            width={40}
            height={40}
            priority
          />
          <span className="font-headline font-bold text-[15px] sm:text-[18px] leading-none tracking-tight text-primary whitespace-nowrap">
            R&amp;R Digital Solutions
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hidden md:flex items-center min-h-[44px] px-[15px] text-[15px] font-medium text-[#e9efee] hover:text-[#69d8d0] transition-colors no-underline whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/#contact"
            className="ml-2 flex items-center min-h-[44px] px-3 sm:px-[16px] border border-[#69d8d0] rounded-[4px] text-[13px] sm:text-[15px] font-medium text-[#69d8d0] hover:bg-[#69d8d0] hover:text-[#04201e] transition-all duration-250 no-underline whitespace-nowrap"
          >
            Start a project
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden ml-1 p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-primary hover:text-on-surface transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-[68px] z-30 bg-[#070b0c]/98 backdrop-blur-lg md:hidden px-6 py-8 flex flex-col gap-2 overflow-y-auto border-t border-[#223031]"
          >
            {[
              ...navLinks,
              { label: "Reviews", href: "/#reviews" },
              { label: "FAQ", href: "/#faq" },
            ].map((link, idx) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.28 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-headline text-2xl font-semibold text-[#e9efee] hover:text-[#69d8d0] py-3 border-b border-[#223031]/70 no-underline transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="rr-btn mt-6 w-full"
            >
              Start a project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
