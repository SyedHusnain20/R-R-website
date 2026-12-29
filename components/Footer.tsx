import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between items-center gap-x-6 gap-y-3 py-[28px] rr-gutter text-[15px] text-[#a5b3b1] border-t border-[#223031] bg-[#070b0c]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="text-[#e9efee] font-headline font-medium">
          R&amp;R Digital Solutions
        </span>
        <span className="text-[#a5b3b1]/70">© {new Date().getFullYear()}</span>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <Link href="/about" className="rr-link inline-flex items-center min-h-[32px]">
          About
        </Link>
        <Link href="/privacy-policy" className="rr-link inline-flex items-center min-h-[32px]">
          Privacy
        </Link>
        <Link href="/terms" className="rr-link inline-flex items-center min-h-[32px]">
          Terms
        </Link>
        <Link href="/cookie-policy" className="rr-link inline-flex items-center min-h-[32px]">
          Cookies
        </Link>
      </nav>
    </footer>
  );
}
