import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Target, ShieldCheck, Rocket, Users } from "lucide-react";
import Experience from "@/components/Experience";
import { Reveal } from "@/components/Motion/Reveal";

export const metadata: Metadata = {
  title: "About Us — Meet the Founders",
  description:
    "Meet the founders of R&R Digital Solutions — Sheroz Khan and Hasnain Zainulabdin. An engineering-first digital agency building AI automation, custom chatbots, and data analytics solutions from Hyderabad, Pakistan.",
  alternates: {
    canonical: "https://rrdigitalsolutions.org/about",
  },
  openGraph: {
    title: "About Us — Meet the R&R Digital Solutions Founders",
    description:
      "Meet the founders of R&R Digital Solutions — an engineering-first digital agency building AI automation, custom software, and data analytics solutions.",
    url: "https://rrdigitalsolutions.org/about",
    type: "website",
  },
};

// Admin saves refresh this page at once; the hourly refresh also picks up edits made in Supabase.
export const revalidate = 3600;

export default function AboutPage() {
  const founders = [
    {
      name: "Sheroz Khan",
      role: "Chief Strategy/Finance Officer",
      accent: "secondary",
      img: "/sheroz.png",
      bio:  "Engineer Sheroz leads strategy, client partnerships, and business operations at R&R Digital Solutions, ensuring every project is aligned with client goals and delivers measurable value. With a Bachelor's degree in Industrial Engineering from Mehran University of Engineering & Technology and professional experience at Dawlance (Beko) and Haleon, he brings expertise in process optimization, digital transformation, data analytics, and operational excellence. His ability to bridge business strategy with technology helps clients adopt smarter, more efficient solutions while ensuring every engagement is scoped clearly, executed efficiently, and built for long-term success.",
    },
    {
      name: "Hasnain Zainulabdin",
      role: "Chief Technology/Production Officer",
      accent: "primary",
      img: "/hasnain-portrait.png",
      bio: "Engineer Hasnain leads engineering, AI strategy, and technical delivery at R&R Digital Solutions, designing intelligent software solutions that solve complex business challenges. With a Bachelor's degree in Software Engineering from the University of Sindh and specialized 1-year training program in AI & Data Science from SMIT, he brings expertise in AI chatbots, RAG systems, FastAPI, automation, and full-stack development. He has led the development of flagship platforms including ShariahEase, QanoonDaan, and Raabta, delivering scalable, production-ready solutions that help businesses accelerate their digital transformation.",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Precision Engineering",
      desc: "Every system is architected deliberately — clean data models, sound APIs, and code built to be maintained, not just shipped.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Partnership",
      desc: "Clear scopes, honest timelines, and no black-box decisions. You always know what's being built and why.",
    },
    {
      icon: Rocket,
      title: "Practical Innovation",
      desc: "We use AI and automation where they genuinely save time or money — not as a buzzword bolted onto a proposal.",
    },
    {
      icon: Users,
      title: "Client-Centric Delivery",
      desc: "Small enough to stay hands-on with every project, and structured enough to deliver production-grade results.",
    },
  ];

  return (
    <>
      {/* Page Header */}
      <Reveal>
      <section className="pt-20 md:pt-28 pb-16 px-5 md:px-[64px] max-w-[1280px] mx-auto">
        <h6 className="font-mono-custom text-xs text-primary uppercase mb-4 tracking-widest font-semibold">
          Who We Are
        </h6>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl uppercase mb-8 font-bold tracking-tight border-l-4 border-secondary pl-6">
          About R&amp;R Digital Solutions
        </h1>
        <p className="text-on-surface-variant font-body text-base sm:text-lg leading-relaxed max-w-3xl">
          &quot;R&amp;R Digital Solutions is a two-person engineering studio dedicated to helping businesses modernize through AI,
          automation, and custom software. As more organizations embrace digital transformation,
          they need reliable technology solutions that streamline operations without sacrificing quality, performance, or scalability.
          We specialize in AI chatbots, business automation, full-stack development, and data analytics, delivering robust,
          production-ready solutions that solve real business challenges and create lasting value.&quot;
        </p>
      </section>
      </Reveal>

      {/* Founders */}
      <Reveal delay={0.08}>
      <section className="px-5 md:px-[64px] max-w-[1280px] mx-auto pb-24">
        <h2 className="font-headline text-2xl sm:text-3xl uppercase mb-12 font-bold tracking-tight">
          The Founders
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {founders.map((founder) => {
            const isSecondary = founder.accent === "secondary";
            const ringClass = isSecondary ? "border-secondary" : "border-primary";
            const roleClass = isSecondary ? "text-secondary" : "text-primary";
            const hoverClass = isSecondary ? "hover:border-secondary/50" : "hover:border-primary/50";
            return (
              <div
                key={founder.name}
                className={`border border-[#223031] bg-[#131c1d] rounded-[8px] p-8 flex flex-col items-start transition-all duration-300 hover:-translate-y-1 ${hoverClass}`}
              >
                <div
                  className={`relative w-24 h-24 mb-6 rounded-full border-2 ${ringClass} p-1 overflow-hidden bg-[#0d1415]`}
                >
                  <Image
                    fill
                    sizes="96px"
                    className="object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
                    alt={`${founder.name} — ${founder.role} at R&R Digital Solutions`}
                    src={founder.img}
                  />
                </div>
                <h3 className="font-headline text-xl uppercase font-bold text-[#e9efee] mb-1">
                  {founder.name}
                </h3>
                <p className={`font-mono-custom text-xs tracking-wider font-semibold mb-4 ${roleClass}`}>
                  {founder.role}
                </p>
                <p className="text-[#a5b3b1] font-body text-sm leading-relaxed">
                  {founder.bio}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      </Reveal>

      {/* Work history (hidden until the admin publishes an entry) */}
      <Experience />

      {/* Values */}
      <section className="px-5 md:px-[64px] max-w-[1280px] mx-auto pb-24">
        <h2 className="font-headline text-2xl sm:text-3xl uppercase mb-12 font-bold tracking-tight">
          How We Work
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm flex items-center justify-center border border-primary/20 bg-on-primary/10 text-primary shrink-0">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
                <div>
                  <h5 className="font-headline text-lg uppercase font-semibold text-on-surface mb-2">
                    {value.title}
                  </h5>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <Reveal>
      <section className="px-5 md:px-[64px] max-w-[1280px] mx-auto pb-28">
        <div className="border border-[#223031] rounded-[8px] bg-[#0d1415] py-14 px-8 text-center relative overflow-hidden">
          <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-48 line-fade opacity-70 pointer-events-none" />
          <h3 className="font-headline text-2xl sm:text-3xl font-semibold tracking-tight text-[#e9efee] mb-4">
            Want to work with us?
          </h3>
          <p className="text-[#a5b3b1] font-body text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Tell us about your project and we&apos;ll get back to you with an honest read on scope, timeline, and cost.
          </p>
          <Link href="/#contact" className="rr-btn">
            Start a project
          </Link>
        </div>
      </section>
      </Reveal>
    </>
  );
}
