"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Team", href: "/#team" },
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
        className={`sticky top-0 z-40 flex items-center justify-between gap-4 py-3.5 rr-gutter transition-colors duration-200 ${
          scrolled
            ? "bg-[#070b0c]/92 backdrop-blur-md border-b border-[#223031]/80"
            : "bg-[#070b0c]/82 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <Link
          href="/"
          aria-label="R&R Digital Solutions, home"
          className="flex items-center gap-2.5 sm:gap-3 min-h-[44px] text-[#e9efee] hover:text-[#e9efee] no-underline shrink-0"
        >
          <svg
            viewBox="112 196 484 332"
            aria-hidden="true"
            className="w-8 sm:w-[42px] h-auto shrink-0"
          >
            <path
              fill="#69d8d0"
              d="M118 204H283A95 95 0 0 1 290 394L412 522H330L148 338H278A37 37 0 0 0 278 264H164Z"
            />
            <path
              fill="#e9efee"
              d="M330 201H470A97 97 0 0 1 468 394L590 522H505L368 379Q385 362 391 338H466A38 38 0 0 0 466 262H388Q370 222 330 201Z"
            />
          </svg>
          <span className="font-headline font-semibold text-[15px] sm:text-[18px] leading-none tracking-[-0.015em] whitespace-nowrap">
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
            className="ml-2 flex items-center min-h-[44px] px-3 sm:px-[15px] border border-[#69d8d0] rounded-[4px] text-[13px] sm:text-[15px] font-medium text-[#69d8d0] hover:bg-[#69d8d0] hover:text-[#04201e] transition-colors no-underline whitespace-nowrap"
          >
            Start a project
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden ml-1 p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#e9efee] hover:text-[#69d8d0] transition-colors cursor-pointer"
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] z-30 bg-[#070b0c]/98 backdrop-blur-lg md:hidden px-6 py-8 flex flex-col gap-2 overflow-y-auto border-t border-[#223031]"
          >
            {[
              ...navLinks,
              { label: "Reviews", href: "/#reviews" },
              { label: "Questions", href: "/#faq" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-headline text-2xl font-semibold text-[#e9efee] hover:text-[#69d8d0] py-3 border-b border-[#223031]/70 no-underline transition-colors"
              >
                {link.label}
              </Link>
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
