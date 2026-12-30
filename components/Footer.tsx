import Link from "next/link";
import Image from "next/image";
import { Share2, Network, Users } from "lucide-react";

/**
 * Footer restored from the previous design and harmonized with the
 * obsidian (#050809 / #223031), teal (#69d8d0), and amber (#fbba6b) palette.
 */
export default function Footer() {
  return (
    <footer className="bg-[#050809] border-t border-[#fbba6b]/20 pt-20 pb-10 mt-auto relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 line-fade-gold opacity-60 pointer-events-none"
      />

      <div className="max-w-[1320px] mx-auto px-[var(--g)]">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-3 mb-6 no-underline group w-fit">
              <Image
                alt="R&R Digital Solutions logo — AI automation and custom software engineering"
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
                src="/logo.png"
                width={48}
                height={48}
              />
              <span className="font-headline text-2xl font-bold text-primary tracking-tight">
                R&amp;R Digital Solutions
              </span>
            </Link>
            <p className="text-[#a5b3b1] font-body mb-8 text-sm leading-relaxed">
              Engineering superior digital products, AI assistants, and practical automations for ambitious teams worldwide.
            </p>
            <div className="flex gap-3.5">
              <a
                className="w-10 h-10 rounded-full border border-[#223031] bg-[#0d1415] flex items-center justify-center hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all duration-300 text-[#a5b3b1]"
                href="https://linkedin.com/company/r&r-digital_solutions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Share2 size={16} />
              </a>
              <a
                className="w-10 h-10 rounded-full border border-[#223031] bg-[#0d1415] flex items-center justify-center hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all duration-300 text-[#a5b3b1]"
                href="https://www.instagram.com/rr_digitalsolution/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Network size={16} />
              </a>
              <a
                className="w-10 h-10 rounded-full border border-[#223031] bg-[#0d1415] flex items-center justify-center hover:border-secondary hover:text-secondary hover:-translate-y-0.5 transition-all duration-300 text-[#a5b3b1]"
                href="https://wa.me/923343653550"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <Users size={16} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-12 w-full md:w-auto">
            <div>
              <h6 className="font-mono-custom text-xs text-[#e9efee] uppercase mb-5 tracking-widest font-semibold">
                Solutions
              </h6>
              <ul className="space-y-3.5 font-mono-custom text-xs text-[#a5b3b1]">
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#services">
                    AI &amp; Automation
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#services">
                    Custom Chatbots
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#services">
                    Data Analytics
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#services">
                    Custom Software
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#work">
                    Selected Work
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h6 className="font-mono-custom text-xs text-[#e9efee] uppercase mb-5 tracking-widest font-semibold">
                Company
              </h6>
              <ul className="space-y-3.5 font-mono-custom text-xs text-[#a5b3b1]">
                <li>
                  <Link className="hover:text-primary transition-colors" href="/about">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#process">
                    How It Runs
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#reviews">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/#contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h6 className="font-mono-custom text-xs text-[#e9efee] uppercase mb-5 tracking-widest font-semibold">
                Legal
              </h6>
              <ul className="space-y-3.5 font-mono-custom text-xs text-[#a5b3b1]">
                <li>
                  <Link className="hover:text-primary transition-colors" href="/privacy-policy">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/terms">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-primary transition-colors" href="/cookie-policy">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[#223031]/70 text-[#a5b3b1] font-mono-custom text-[11px] opacity-75 gap-4">
          <p>© {new Date().getFullYear()} R&amp;R Digital Solutions. Engineering the Future.</p>
          <div className="flex flex-wrap gap-6 sm:gap-8">
            <span>Designed for High Performance</span>
            <span className="text-primary">System Status: Optimal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
