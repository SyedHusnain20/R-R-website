import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const founders = [
  {
    name: "Hasnain Zainulabdin",
    bio: "Software engineer. Led ShariahEase, QanoonDaan and Raabta.",
    img: "/hasnain-portrait.png",
    href: "https://hasnainzainulabdinporfolio.vercel.app/",
    position: "object-top",
  },
  {
    name: "Sheroz Khan",
    bio: "Industrial engineer. Has worked at Dawlance and Haleon.",
    img: "/sheroz.png",
    href: "/Sheroz_CV.pdf",
    position: "object-center",
  },
];

export default function About() {
  return (
    <section
      id="team"
      className="rr-section bg-[#070b0c] grid grid-cols-1 lg:grid-cols-[1.35fr_1fr_1fr] gap-[clamp(24px,2.4vw,44px)] items-start"
    >
      <div>
        <h2 className="rr-h2 text-[#e9efee] lg:text-[clamp(34px,3.7vw,60px)]">
          You work with the engineers
        </h2>
        <p className="mt-6 text-[#a5b3b1] text-[17px] leading-[1.65] max-w-[27em]">
          There are no account managers in between. The two people on your first call run your project, online, from Hyderabad, Pakistan.
        </p>
        <Link
          href="/about"
          className="rr-link inline-flex items-center gap-1.5 min-h-[44px] mt-6 font-semibold text-[15px]"
        >
          More about us
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <div className="contents">
        {founders.map((person) => (
          <figure key={person.name} className="w-full">
            <a
              href={person.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative w-full aspect-[4/5] rounded-[8px] overflow-hidden bg-[#0d1415] border border-[#223031]/70 group"
            >
              <Image
                src={person.img}
                alt={person.name}
                fill
                sizes="(max-width: 1024px) 100vw, 28vw"
                className={`object-cover ${person.position} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              />
            </a>
            <figcaption className="mt-4 text-[#a5b3b1] text-[15px] leading-[1.5]">
              <b className="block text-[#e9efee] font-headline font-semibold text-[21px] leading-[1.35]">
                {person.name}
              </b>
              {person.bio}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
