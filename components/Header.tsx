"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "/#services" },
    { label: "Automation & Analytics", href: "/#automation" },
    { label: "AI & Software", href: "/#ai-software" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex items-center justify-between w-full max-w-[1280px] mx-auto transition-all duration-300 ease-in-out px-5 md:px-8 lg:px-8 xl:px-[64px] border-b",
          scrolled
            ? "py-3 bg-background-custom/95 backdrop-blur-md border-outline-variant/30 shadow-lg shadow-black/10"
            : "py-5 bg-background-custom/80 backdrop-blur-sm border-transparent"
        )}
      >
        <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Image
            alt="R&R Digital Solutions logo — teal and gold emblem"
            className="h-8 sm:h-10 w-auto"
            src="/logo.png"
            width={40}
            height={40}
            priority
          />
          <span className="font-headline font-bold text-base sm:text-lg lg:text-base xl:text-xl tracking-tighter text-primary whitespace-nowrap">
            R&R Digital Solutions
          </span>
        </Link>

        {/* Desktop Links — only shown from lg (1024px) up. Tablets (md/lg gap)
            don't have room for logo + links + button in one row, so they get
            the hamburger menu instead. */}
        <div className="hidden lg:flex items-center gap-3.5 xl:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              className="text-on-surface-variant hover:text-primary transition-colors duration-300 font-mono-custom text-[11px] xl:text-xs uppercase tracking-normal xl:tracking-wider whitespace-nowrap"
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link
            href="/#contact"
            className="hidden sm:inline-block bg-primary text-on-primary px-4 xl:px-6 py-2 font-mono-custom text-xs uppercase tracking-widest hover:brightness-110 transition-all font-semibold rounded-sm whitespace-nowrap"
          >
            Get Started
          </Link>

          {/* Mobile/Tablet Menu Toggle — visible below lg (1024px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-primary hover:text-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile/Tablet Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 pt-20 px-5 bg-background-custom/95 backdrop-blur-lg flex flex-col gap-6 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-5 mt-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-on-surface hover:text-primary transition-colors font-headline text-2xl uppercase font-semibold"
                  href={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-primary text-on-primary py-4 mt-8 font-mono-custom text-sm uppercase tracking-widest hover:brightness-110 transition-all font-semibold rounded-sm"
            >
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}