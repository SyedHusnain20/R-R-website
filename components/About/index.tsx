import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Motion/Reveal";

const FOUNDERS = [
  {
    name: "Sheroz Khan",
    detail: "Industrial engineer. Worked at Dawlance and Haleon.",
    photo: "/sheroz.png",
    position: "object-[48%_50%]",
    href: "/Sheroz_CV.pdf",
    opens: "CV",
  },
  {
    name: "Hasnain Zainulabdin",
    detail: "Software engineer. Led ShariahEase.",
    photo: "/hasnain-portrait.png",
    position: "object-[50%_20%]",
    href: "https://hasnainzainulabdinporfolio.vercel.app/",
    opens: "portfolio",
  },
];

export default function About() {
  return (
    <section id="about" className="rr-section bg-[#070b0c] relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-x-[clamp(40px,6vw,110px)] gap-y-12">
        <Reveal className="flex flex-col items-start">
          <h2 className="rr-h2 text-[#e9efee]">You work with the engineers</h2>
          <p className="mt-6 max-w-[27em] text-[18px] leading-[1.65] text-[#c6d1cf]">
            No account managers. The two people on your first call build your project.
          </p>
          <Link
            href="/about"
            className="group rr-link inline-flex items-center gap-2 mt-6 min-h-[44px] text-[16px] font-medium"
          >
            More about us
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="rr-founders grid grid-cols-2 gap-3 sm:gap-5">
          {FOUNDERS.map(({ name, detail, photo, position, href, opens }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-[8px]"
            >
              <span className="block relative aspect-[3/4] overflow-hidden rounded-[8px] bg-[#0a0d0e]">
                <Image
                  fill
                  src={photo}
                  alt=""
                  sizes="(max-width: 1024px) 50vw, 29vw"
                  className={`object-cover ${position} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
                />
              </span>
              <span className="flex items-start justify-between gap-2 mt-5 font-headline font-semibold text-[clamp(17px,1.8vw,27px)] leading-[1.2] tracking-[-0.02em] text-[#e9efee]">
                {name}
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 mt-[0.15em] text-[#a5b3b1] transition-colors group-hover:text-[#69d8d0]"
                />
              </span>
              <span className="block mt-2 text-[16px] leading-[1.5] text-[#b8c6c5]">{detail}</span>
              <span className="sr-only">Opens {opens} in a new tab</span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
